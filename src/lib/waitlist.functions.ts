import { createServerFn } from "@tanstack/react-start";

import { waitlistSchema } from "@/lib/waitlist-schema";

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator(waitlistSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const submission = {
      email: data.email,
      company: data.company,
      role: data.role,
    };

    const { data: inserted, error } = await supabaseAdmin
      .from("waitlist_submissions")
      .insert(submission)
      .select("id, queue_number")
      .single();

    if (inserted) {
      return { queueNumber: inserted.queue_number, alreadyJoined: false };
    }

    if (error?.code === "23505") {
      const { data: existing, error: lookupError } = await supabaseAdmin
        .from("waitlist_submissions")
        .select("queue_number")
        .eq("email", data.email)
        .single();

      if (existing) {
        return { queueNumber: existing.queue_number, alreadyJoined: true };
      }

      console.error("Waitlist lookup failed", lookupError?.code ?? "unknown");
    } else {
      console.error("Waitlist insert failed", error?.code ?? "unknown");
    }

    throw new Error("We couldn't save your place. Please try again.");
  });

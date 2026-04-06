import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getResend } from "@/lib/resend";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, first_name, city, source } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Extract UTM params from referrer if available
    const referer = request.headers.get("referer") || "";
    let campaign: string | null = null;
    try {
      const url = new URL(referer);
      campaign = url.searchParams.get("utm_campaign");
    } catch {
      // no-op
    }

    // Insert into Supabase via SSR client
    const supabase = await createClient();
    const { error: dbError } = await supabase
      .from("waitlist_signups")
      .upsert(
        {
          email: email.toLowerCase().trim(),
          first_name: first_name?.trim() || null,
          city: city?.trim() || null,
          source: source || "direct",
          campaign,
          status: "confirmed",
          confirmed_at: new Date().toISOString(),
        },
        { onConflict: "email" }
      )
      .select()
      .single();

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Failed to save signup" },
        { status: 500 }
      );
    }

    // Send confirmation email via Resend
    const firstName = first_name?.trim() || "";
    const greeting = firstName ? `${firstName}, you` : "You";

    try {
      await getResend().emails.send({
        from: "Red Century <perfect@redcentury.co>",
        to: email.toLowerCase().trim(),
        subject: "You\u2019re on the Red Century waitlist",
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
            <p style="color: #c41e3a; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 24px;">Red Century</p>
            <h1 style="font-size: 24px; font-weight: 300; color: #111; margin-bottom: 16px;">${greeting}\u2019re in.</h1>
            <p style="color: #666; font-size: 14px; line-height: 1.7; margin-bottom: 24px;">
              Thanks for joining the Red Century waitlist. We\u2019re opening founding spots soon for our precision red sole restoration service.
            </p>
            <p style="color: #666; font-size: 14px; line-height: 1.7; margin-bottom: 24px;">
              As a waitlist member, you\u2019ll get priority booking and exclusive founding-client pricing before we open to the public.
            </p>
            <p style="color: #666; font-size: 14px; line-height: 1.7;">
              We\u2019ll be in touch when it\u2019s time.
            </p>
            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
              <p style="color: #999; font-size: 11px;">Red Century \u00b7 Luxury sole restoration</p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      // Log but don't fail the signup — the row is saved
      console.error("Resend email error:", emailError);
    }

    // Notify internal inbox (optional — won't block signup)
    try {
      const notifyEmail = process.env.NOTIFY_EMAIL;
      if (notifyEmail) {
        await getResend().emails.send({
          from: "Red Century <perfect@redcentury.co>",
          to: notifyEmail,
          subject: `New waitlist signup: ${email}`,
          html: `
            <p><strong>New signup</strong></p>
            <p>Email: ${email}</p>
            <p>Name: ${firstName || "(not provided)"}</p>
            <p>City: ${city?.trim() || "(not provided)"}</p>
            <p>Source: ${source || "direct"}</p>
            <p>Time: ${new Date().toISOString()}</p>
          `,
        });
      }
    } catch {
      // silent — internal notification is best-effort
    }

    return NextResponse.json({
      success: true,
      message: "You\u2019re on the list",
    });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


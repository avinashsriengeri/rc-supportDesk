import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, message } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Get environment variables
    const apiUrl = process.env.NEXT_PUBLIC_CONSOLE_API_URL;
    const token = process.env.RELIANCE_COMPANY_TOKEN;

    console.log('API URL:', apiUrl);
    console.log('Token exists:', !!token);

    if (!apiUrl || !token) {
      console.error("Missing environment variables");
      return NextResponse.json(
        { success: false, error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Format data for console API
    // Combine firstName + lastName → name
    const fullName = `${firstName} ${lastName}`.trim();
    
    // Format as ARRAY (console API requirement)
    const enquiryData = [{
      name: fullName,
      email: email.trim(),
      phone: "",
      source: "Support Desk",
      location: "",
      comments: message.trim()
    }];

    console.log('Sending to Console API:', enquiryData);

    // Build URL with token
    const url = new URL(apiUrl);
    url.searchParams.append("token", token);

    console.log('Full URL:', url.toString().replace(token, 'TOKEN_HIDDEN'));

    // Call console API
    const response = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(enquiryData),
    });

    console.log('Console API response status:', response.status);

    // Handle response
    const responseText = await response.text();
    console.log('Console API response text:', responseText);

    if (!responseText || responseText.trim() === '') {
      if (response.status === 200) {
        return NextResponse.json(
          { success: true, message: "Thank you for contacting us! We'll get back to you soon." },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { success: false, error: "Empty response from server" },
        { status: 500 }
      );
    }

    // Parse JSON response
    let responseData;
    try {
      responseData = JSON.parse(responseText);
      console.log('Parsed response:', responseData);
    } catch (parseError) {
      console.error('Parse error:', parseError);
      if (response.status === 200) {
        return NextResponse.json(
          { success: true, message: "Thank you for contacting us! We'll get back to you soon." },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { success: false, error: "Invalid response from server" },
        { status: 500 }
      );
    }

    // Check if console API returned success
    if (response.ok && responseData.status === 'success') {
      return NextResponse.json(
        { success: true, message: "Thank you for contacting us! We'll get back to you soon." },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { 
          success: false, 
          error: responseData.message || "Failed to submit enquiry" 
        },
        { status: response.status || 500 }
      );
    }

  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}

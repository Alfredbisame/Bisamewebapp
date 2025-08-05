import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    console.log('Received request at /api/auth/changepassword');
    
    // Parse the request body
    const requestText = await request.text();
    console.log('Raw request body:', requestText);
    
    let body;
    try {
      body = JSON.parse(requestText);
    } catch (e) {
      console.error('Failed to parse request body as JSON:', e);
      return NextResponse.json({
        success: false,
        message: 'Invalid JSON in request body',
      }, { status: 400 });
    }
    
    console.log('Parsed request body:', body);
    
    const { userid, password } = body;
    
    // Validate required fields
    if (!userid) {
      console.error('Missing userid in request');
      return NextResponse.json({
        success: false,
        message: 'Missing required field: userid',
      }, { status: 400 });
    }
    
    if (!password) {
      console.error('Missing password in request');
      return NextResponse.json({
        success: false,
        message: 'Missing required field: password',
      }, { status: 400 });
    }
    
    const apiUrl = process.env.NEXT_PUBLIC_CHANGEPASSWORD_API_URL;
    
    if (!apiUrl) {
      console.error('NEXT_PUBLIC_CHANGEPASSWORD_API_URL is not defined');
      return NextResponse.json({
        success: false,
        message: 'Server configuration error: Missing API URL',
      }, { status: 500 });
    }
    
    console.log('Change Password API URL:', apiUrl);
    
    const requestData = { 
      userid, 
      password
    };
    
    console.log('Sending request to external API:', requestData);

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN || ''}`,
      'Accept': 'application/json'
    };
    
    console.log('Request headers:', headers);
   
    try {
      const response = await axios({
        method: 'POST',
        url: apiUrl,
        headers,
        data: requestData,
        timeout: 10000 // 10 second timeout
      });
      
      console.log('External API Response:', {
        status: response.status,
        data: response.data
      });

      return NextResponse.json({
        success: true,
        message: 'Password changed successfully',
        data: response.data
      });
    } catch (apiError: unknown) {
      console.error('External API Error:', apiError);
      
      if (axios.isAxiosError(apiError)) {
        return NextResponse.json(
          {
            success: false,
            message: apiError.response?.data?.message || 'Failed to change password.',
            error: apiError.response?.data || apiError.message,
          },
          { status: apiError.response?.status || 500 }
        );
      }
      
      if (typeof apiError === 'object' && apiError !== null && 'message' in apiError && typeof (apiError as any).message === 'string') {
        return NextResponse.json(
          {
            success: false,
            message: (apiError as any).message,
            error: (apiError as any).response?.data || (apiError as any).message,
          },
          { status: (apiError as any).response?.status || 500 }
        );
      }
      
      return NextResponse.json({
        success: false,
        message: 'Error connecting to authentication service',
        error: (apiError as any).message
      }, { status: 503 });
    }

  } catch (error: unknown) {
    console.error('API Error:', error);
    console.error('Error details:', {
      message: (error as any).message,
      response: (error as any).response?.data,
      status: (error as any).response?.status
    });
    
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: (error as any).response?.data?.message || 'Failed to change password.',
          error: (error as any).response?.data || (error as any).message,
        },
        { status: (error as any).response?.status || 500 }
      );
    }
    let errorMessage = 'Unknown error';
    if (typeof error === 'object' && error !== null && 'message' in error && typeof (error as any).message === 'string') {
      errorMessage = (error as any).message;
    }
    return NextResponse.json(
      { success: false, message: 'Server error', error: errorMessage },
      { status: 500 }
    );
  }
}

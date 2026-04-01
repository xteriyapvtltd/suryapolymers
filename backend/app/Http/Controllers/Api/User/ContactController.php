<?php

// namespace App\Http\Controllers\Api\User;

// use App\Http\Controllers\Controller;
// use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Mail;
// use Illuminate\Support\Facades\Log;
// use Exception;

// class ContactController extends Controller
// {
//     public function sendEnquiry(Request $request)
//     {
//         $request->validate([
//             'fullName' => 'required|string',
//             'email'    => 'required|email',
//             'category' => 'required',
//             'details'  => 'required',
//         ]);

//         $data = $request->all();

//         try {
//             Log::info('Mail process started...');

//             // STEP 1: Sending Lead Details to YOUR Company Mail (cs@xteriya.com)
//             // Inga 'to' address-ah unga company mail-kae maathirukan
//             Mail::html("
//                 <div style='font-family: sans-serif; padding: 20px; border: 2px solid #1e3a8a;'>
//                     <h2 style='color: #1e3a8a;'>New Website Inquiry</h2>
//                     <p><b>From:</b> {$data['fullName']} ({$data['email']})</p>
//                     <p><b>Category:</b> {$data['category']}</p>
//                     <p><b>Message:</b> {$data['details']}</p>
//                     <hr>
//                     <p>Please follow up with this lead immediately.</p>
//                 </div>
//             ", function ($message) use ($data) {
//                 // IT IS BETTER TO SEND TO THE SAME MAIL OR A GMAIL FOR TESTING
//                 $message->to('cs@xteriya.com') 
//                     ->subject("📩 New Lead: {$data['fullName']}")
//                     ->from('cs@xteriya.com', 'Xteriya Web System');
//             });

//             // STEP 2: Auto-Reply to the User
//             Mail::html("
//                 <div style='font-family: sans-serif; padding: 20px;'>
//                     <h3>Hi {$data['fullName']},</h3>
//                     <p>We have received your message. Our team will get back to you soon.</p>
//                     <br>
//                     <p>Regards,<br>Xteriya Team</p>
//                 </div>
//             ", function ($message) use ($data) {
//                 $message->to($data['email'])
//                     ->subject("Thank you for contacting Xteriya")
//                     ->from('cs@xteriya.com', 'Xteriya Support');
//             });

//             Log::info('Both mails processed.');

//             return response()->json(['success' => true, 'message' => 'Success!'], 200);

//         } catch (Exception $e) {
//             Log::error('Mail Error: ' . $e->getMessage());
//             return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
//         }
//     }
// }



namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Exception;

class ContactController extends Controller
{
    public function sendEnquiry(Request $request)
    {
        $request->validate([
            'fullName' => 'required|string',
            'email'    => 'required|email',
            'category' => 'required',
            'details'  => 'required',
        ]);

        $data = $request->all();

        try {
            // STEP 1: Professional Lead Notification for Company (cs@xteriya.com)
            Mail::html("
                <div style='background-color: #f4f7f6; padding: 30px; font-family: sans-serif;'>
                    <div style='max-width: 600px; margin: auto; background: #ffffff; padding: 20px; border-radius: 10px; border-top: 5px solid #1e3a8a; box-shadow: 0 4px 10px rgba(0,0,0,0.1);'>
                        <h2 style='color: #1e3a8a; border-bottom: 1px solid #eee; padding-bottom: 10px; text-align: center;'>🚀 New Business Inquiry</h2>
                        <p style='color: #555; font-size: 16px;'>You have received a new lead from the website contact form.</p>
                        
                        <table style='width: 100%; border-collapse: collapse; margin: 20px 0;'>
                            <tr>
                                <td style='padding: 10px; border: 1px solid #f0f0f0; background: #fafafa; font-weight: bold; width: 30%;'>Client Name</td>
                                <td style='padding: 10px; border: 1px solid #f0f0f0;'>{$data['fullName']}</td>
                            </tr>
                            <tr>
                                <td style='padding: 10px; border: 1px solid #f0f0f0; background: #fafafa; font-weight: bold;'>Email Address</td>
                                <td style='padding: 10px; border: 1px solid #f0f0f0;'><a href='mailto:{$data['email']}' style='color: #1e3a8a; text-decoration: none;'>{$data['email']}</a></td>
                            </tr>
                            <tr>
                                <td style='padding: 10px; border: 1px solid #f0f0f0; background: #fafafa; font-weight: bold;'>Category</td>
                                <td style='padding: 10px; border: 1px solid #f0f0f0;'><span style='background: #e0e7ff; color: #1e3a8a; padding: 3px 8px; border-radius: 5px; font-size: 12px;'>{$data['category']}</span></td>
                            </tr>
                            <tr>
                                <td style='padding: 10px; border: 1px solid #f0f0f0; background: #fafafa; font-weight: bold;'>Requirements</td>
                                <td style='padding: 10px; border: 1px solid #f0f0f0; line-height: 1.5;'>{$data['details']}</td>
                            </tr>
                        </table>
                        
                        <div style='text-align: center; margin-top: 20px;'>
                            <p style='font-size: 12px; color: #999;'>System Generated Notification - Xteriya Solutions</p>
                        </div>
                    </div>
                </div>
            ", function ($message) use ($data) {
                $message->to('cs@xteriya.com') 
                    ->subject("📩 NEW LEAD: {$data['fullName']} - {$data['category']}")
                    ->from('cs@xteriya.com', 'Xteriya Web System');
            });

            // STEP 2: Professional Auto-Reply for the Customer
            Mail::html("
                <div style='background-color: #f8fafc; padding: 30px; font-family: sans-serif;'>
                    <div style='max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); text-align: center;'>
                        <div style='margin-bottom: 20px;'>
                             <h1 style='color: #1e3a8a; margin: 0;'>Thank You!</h1>
                        </div>
                        <p style='font-size: 18px; color: #333;'>Hello <b>{$data['fullName']}</b>,</p>
                        <p style='color: #555; line-height: 1.6; font-size: 15px;'>
                            We've received your inquiry regarding <b>{$data['category']}</b>. 
                            Our team is currently reviewing your details and we will get back to you within 24 business hours.
                        </p>
                        <div style='margin: 30px 0; padding: 15px; background: #f0f9ff; border-radius: 8px; color: #0369a1; font-style: italic;'>
                            \"Building excellence together through quality and commitment.\"
                        </div>
                        <p style='color: #777; font-size: 14px;'>
                            If you have any urgent questions, feel free to reply to this email.
                        </p>
                        <hr style='border: 0; border-top: 1px solid #eee; margin: 30px 0;'>
                        <p style='margin: 0; font-weight: bold; color: #1e3a8a;'>Best Regards,</p>
                        <p style='margin: 5px 0; color: #333;'>The Xteriya Team</p>
                    </div>
                </div>
            ", function ($message) use ($data) {
                $message->to($data['email'])
                    ->subject("We've received your inquiry - Xteriya Solutions")
                    ->from('cs@xteriya.com', 'Xteriya Support');
            });

            return response()->json(['success' => true, 'message' => 'Success!'], 200);

        } catch (Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }
}
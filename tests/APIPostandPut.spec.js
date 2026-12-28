import {test, expect} from '@playwright/test'

test('To test the Post and then PUT API call', async ({request})=>
{
    const AuthData= 
    {
    "username" : "admin",
    "password" : "password123"
    }
    const AuthResponse= await request.post('https://restful-booker.herokuapp.com/auth',
        {headers:
             {
                "Content-Type": "application/json"
            },
             data: 
             AuthData 
            })
const JsonAuthResponse = await AuthResponse.json()

       
        const Token = JsonAuthResponse.token
         console.log("Token is "+ Token)

   const  CreateBookingdata = {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : 
    {
    "checkin" : "2026-01-01",
    "checkout" : "2026-12-12"
    },
    "additionalneeds" : "Breakfast"
    }

    const PostRequest = await request.post('https://restful-booker.herokuapp.com/booking',
        {headers:
            {
                "Content-Type": "application/json"},
                data : CreateBookingdata 
            }
        )

        const JsonPostRequest = await PostRequest.json()

       // console.log(JsonPostRequest)
        const BookingId = JsonPostRequest.bookingid
        console.log("Booking id is " +BookingId)


       const UpdateData = {
                        "firstname" : "James",
                        "lastname" : "Black"
                     }

     const PutRequest = await request.patch('https://restful-booker.herokuapp.com/booking/'+BookingId,
        {
            headers : 
            { 
        "Content-Type": "application/json",
        "Accept" : "application/json", 
        "Cookie" : "token=" +Token
        },
            data : UpdateData 
    }
        
    );   
        const JsonPutRequest = await PutRequest.json()
        const UpdatedFirstName = JsonPutRequest.firstname
        console.log("Updated first name is " +UpdatedFirstName)

    })
import {test, expect} from '@playwright/test'

test('test the Authentication API', async ({request})=>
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

      const   CreateBookingData = {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
        
    const GetResponse = await request.post('https://restful-booker.herokuapp.com/booking',
        {headers:
            {
                "Content-Type": "application/json",
                "Cookie": "token=" + Token
            },
            data: CreateBookingData
        }
     )
     const JsonGetResponse = await GetResponse.json()
     console.log(JsonGetResponse)

    })
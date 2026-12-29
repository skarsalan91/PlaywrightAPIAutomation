import {test, expect} from '@playwright/test'
import { join } from 'node:path'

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
        //token data validation
    expect(Token).not.toBeNull()
    expect(typeof Token).toBe('string')
    expect(Token.length).toBeGreaterThan(0);
    expect(Token).toBeDefined()
    console.log("lenght of the token is " +Token.length)

    //validate Auth status code 
    expect(AuthResponse.status()).toBe(200)
    expect(AuthResponse.statusText()).toBe('OK')
    //expect()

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

     expect(GetResponse.status()).toBe(200)
     expect(GetResponse.statusText()).toBe('OK')
     
     console.log("Status text is "+ GetResponse.statusText())
     const JsonGetResponse = await GetResponse.json()
     console.log(JsonGetResponse)
     expect(GetResponse.bookingid).not.toBeNull()
     //verify data
     expect(JsonGetResponse.booking.firstname).toBe('Jim')
     //verify datatype
     expect(typeof JsonGetResponse.booking.firstname).toBe('string')
     //verify lastname
     expect(JsonGetResponse.booking.lastname).toBe('Brown')
     //verify last name datatype
     expect(typeof JsonGetResponse.booking.lastname).toBe('string')
     //Verify total price value
     expect(JsonGetResponse.booking.totalprice).toBe(111)
     //verify total price data type
     expect(typeof JsonGetResponse.booking.totalprice).toBe('number')
     //verify depositpaid data 
     expect(JsonGetResponse.booking.depositpaid).toBe(true)
     //verify deposite paid data type
     expect(typeof JsonGetResponse.booking.depositpaid).toBe('boolean')
     //verify booking date (checkin) data
     expect(JsonGetResponse.booking.bookingdates.checkin).toBe('2018-01-01')
     //verify booking date (checkin) data  type
     expect(typeof JsonGetResponse.booking.bookingdates.checkin).toBe('string')
    
          //verify booking date (checkout) data
     expect(JsonGetResponse.booking.bookingdates.checkout).toBe('2019-01-01')
     //verify booking date (checkout) data  type
     expect(typeof JsonGetResponse.booking.bookingdates.checkout).toBe('string')
     //verify additonalneeds data 
     expect(JsonGetResponse.booking.additionalneeds).toBe('Breakfast')
     //verify additional needs data type
     expect(typeof JsonGetResponse.booking.additionalneeds).toBe('string')
    })
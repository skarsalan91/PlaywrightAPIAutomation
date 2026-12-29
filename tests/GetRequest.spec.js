import {test, expect} from '@playwright/test'

test('Test the Get Api call', async ({request})=>
{
    const GetResponse = await request.get('https://restful-booker.herokuapp.com/booking')

    const JsonGetResponse = await GetResponse.json()

    console.log(JsonGetResponse)

    expect(GetResponse.status()).toBe(200)
    expect(GetResponse.statusText()).toContain("OK")

    expect(GetResponse.body).not.toBeNull()
    //expect(GetResponse.lenght).toBeGreaterThan(0)
    expect(GetResponse.headers()['content-Type']).toContain('application/json')
    expect(JsonGetResponse.bookingid).not.toBeNull()
    
    //Data type verification
   expect(typeof JsonGetResponse[0].bookingid).toBe('number')

   
   // expect(JsonGetResponse.bookingid).toEqual(expect.any(Number));

    expect(GetResponse.timing().responseEnd).toBeLessThan(2000)


    //Time validation
    const timing = GetResponse.timing();
    console.log(timing.responseEnd)
})
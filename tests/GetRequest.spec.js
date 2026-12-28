import {test, expect} from '@playwright/test'

test('Test the Get Api call', async ({request})=>
{
    const GetResponse = await request.get('https://restful-booker.herokuapp.com/booking')

    const JsonGetResponse = await GetResponse.json()

    // console.log(JsonGetResponse)

    // expect(GetResponse.status()).toBe(200)
    // expect(GetResponse.statusText()).toContain("OK")

    // expect(GetResponse.timing().responseEnd).toBeLessThan(2000)

        const timing = GetResponse.timing();
console.log(timing.responseEnd)
})
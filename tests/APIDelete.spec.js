import {test, expect} from '@playwright/test'

test('To test the Delete API', async ({ request }) => {
  const DeleteApi = await request.delete('https://restful-booker.herokuapp.com/booking/4')

  expect(DeleteApi.status()).toBe(403)
})
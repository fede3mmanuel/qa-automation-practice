import { test, expect } from '@playwright/test';

test('Generate a new note through a POST request', async ({ request }) => {
  const token = process.env.API_TOKEN;

  if (!token) {
    throw new Error('API_TOKEN is not set. Add it to the .env file.');
  }

  const response = await request.post('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      'x-auth-token': token
    },
    data: {
        // The data you want to send in the request body
        'title': 'My Note',
        'description': 'This is the content of my note.',
        'category': 'Home'
    }
  });

  // Parse the response body as JSON and print it to the console
  const data = await response.json();
  // console.log(data);

  // Assert the response status and data
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(data.success).toBe(true);
});

test('Generate all the notes through a GET request', async ({ request }) => {
  const token = process.env.API_TOKEN;

  if (!token) {
    throw new Error('API_TOKEN is not set. Add it to the .env file.');
  }

  const response = await request.get('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      'x-auth-token': token
    }
  });

  // Parse the response body as JSON and print it to the console
  const data = await response.json();
  // Get the first note from the response data and print it to the console
  console.log(data.data[0]);
  // ID of the first note
  const firstNoteId = data.data[0].id;

  // Assert the response status and data
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(data.success).toBe(true);
});

test('Delete a note through a DELETE request', async ({ request }) => {
  const token = process.env.API_TOKEN;

  if (!token) {
    throw new Error('API_TOKEN is not set. Add it to the .env file.');
  }

  const response = await request.delete('https://practice.expandtesting.com/notes/api/notes/123', {
    headers: {
      'x-auth-token': token
    },
    data: {
        // The data you want to send in the request body
        'id': firstNoteId
    }
  });

  // Parse the response body as JSON and print it to the console
  const data = await response.json();
  // Get the first note from the response data and print it to the console
  console.log(data.data[0]);
  // ID of the first note
  const firstNoteId = data.data[0].id;

  // Assert the response status and data
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(data.success).toBe(true);
});
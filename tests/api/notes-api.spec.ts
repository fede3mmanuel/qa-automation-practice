import { test, expect } from '@playwright/test';

var noteId: string;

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
        'title': 'This is the note that will be created and deleted.',
        'description': 'This is the temporal content of the note that will be created and deleted.',
        'category': 'Home'
    }
  });

  // Parse the response body as JSON and print it to the console
  const data = await response.json();
  console.log(data);

  // Assert the response status and data
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);
  expect(data.success).toBe(true);
  // Assert that the note ID is present in the response data
  expect(data.data.id).toBeTruthy();
  noteId = data.data.id; // Store the note ID for later use
});

test('Delete the first note through a DELETE request', async ({ request }) => {
  const token = process.env.API_TOKEN;
  const noteIdToDelete = noteId;

  if (!token) {
    throw new Error('API_TOKEN is not set. Add it to the .env file.');
  }

  // First, get the list of notes to find the ID of the first note
  const notesPreviousTheDelete = await request.get('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      'x-auth-token': token
    }
  });

  // Parse the response body as JSON and print it to the console
  const data = await notesPreviousTheDelete.json();
  // Get the first note from the response data and print it to the console
  // console.log(data.data[0]);

  // Now, delete the first note using its ID
  const responseToDelete = await request.delete(`https://practice.expandtesting.com/notes/api/notes/${noteIdToDelete}`, {
    headers: {
      'x-auth-token': token
    },
    data: {
        // The data you want to send in the request body
        'id': noteIdToDelete
    }
  });

  // Assert the response status and data
  // expect(responseToDelete.ok()).toBeTruthy();
  // expect(response.status()).toBe(200);
  const deletionData = await responseToDelete.json();

  expect(responseToDelete.status()).toBe(200);
  expect(deletionData.success).toBe(true);

  const notesAfterTheDelete = await request.get('https://practice.expandtesting.com/notes/api/notes', {
    headers: {
      'x-auth-token': token
    }
  });

  
  // Parse the response body as JSON and print it to the console
  const notesAfterTheDeletion = await notesAfterTheDelete.json();

  // Assert the response status and data
  expect(notesAfterTheDelete.status()).toBe(200);
  expect(notesAfterTheDeletion.status).toBe(200);

  // Get the new first note
  const newfirstNoteId = notesAfterTheDeletion.data[0].id;

  // Assert that the new first note ID is different from the deleted note ID
  const ids = notesAfterTheDeletion.data.map(note => note.id);
  expect(ids).not.toContain(noteIdToDelete);
  console.log(`The first note ID was: ${noteIdToDelete}, the new first note ID is: ${newfirstNoteId}`);
  
});


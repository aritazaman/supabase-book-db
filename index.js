import { createClient } from "https://cdn.skypack.dev/@supabase/supabase-js@2.7.1"
const supabaseUrl = 'https://lwtrsrwzvrmasdjskmmy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3dHJzcnd6dnJtYXNkanNrbW15Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0ODQzNDEsImV4cCI6MjA4ODA2MDM0MX0.bgisrFtnvAQOwHF4lHuFZgvOyuoPd9wdrz1E1w5MSt4'

const supabase = createClient(supabaseUrl, supabaseKey)

async function getBooks() {
   let {data: books, error} = await supabase
    .from('books')
    .select('*')

    const status = document.getElementById('status');
    if (status) status.textContent = '';

    if (error) {
        console.error('Error fetching books:', error);
        if (status) status.textContent = 'Error: ' + (error.message || JSON.stringify(error));
    }
    console.log('Fetched books:', books?.length ?? 0);

    const bookList = document.getElementById('books');
    if (!bookList || !books) {
        if (status && !error) status.textContent = 'No data available or table body not found.';
        return;
    }

    if (Array.isArray(books) && books.length === 0) {
        if (status) status.textContent = 'No rows found in the `books` table.';
    }
    for (let book of books) {
        bookList.innerHTML += `
            <tr>
                <td>${book.title ?? ''}</td>
                <td>${book.isbn ?? ''}</td>
                <td>${book.author ?? ''}</td>
                <td>${book.publishing_year ?? ''}</td>
            </tr>
        `;
    }
}

getBooks();


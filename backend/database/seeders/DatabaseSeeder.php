<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Author;
use App\Models\Genre;
use App\Models\Book;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Admin User
        User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Administrator',
                'username' => 'admin',
                'password' => Hash::make('Admin123'),
                'role' => 'admin',
            ]
        );

        // Create Authors
        if (Author::count() === 0) {
            $author1 = Author::create(['name' => 'J.K. Rowling']);
            $author2 = Author::create(['name' => 'George R.R. Martin']);
            $author3 = Author::create(['name' => 'J.R.R. Tolkien']);

            // Create Genres
            $genre1 = Genre::create(['name' => 'Fantasy']);
            $genre2 = Genre::create(['name' => 'Adventure']);
            $genre3 = Genre::create(['name' => 'Fiction']);

            // Create Books
            Book::create([
                'title' => 'Harry Potter and the Sorcerer\'s Stone',
                'author_id' => $author1->id,
                'genre_id' => $genre1->id,
                'description' => 'A young boy discovers he is a wizard and attends a magical school.',
                'price' => 19.99,
                'stock' => 50,
                'image' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600'
            ]);

            Book::create([
                'title' => 'A Game of Thrones',
                'author_id' => $author2->id,
                'genre_id' => $genre1->id,
                'description' => 'Nine noble families fight for control over the lands of Westeros.',
                'price' => 24.99,
                'stock' => 30,
                'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&h=600'
            ]);

            Book::create([
                'title' => 'The Hobbit',
                'author_id' => $author3->id,
                'genre_id' => $genre2->id,
                'description' => 'A hobbit goes on an unexpected journey to reclaim a lost kingdom.',
                'price' => 15.50,
                'stock' => 100,
                'image' => 'https://images.unsplash.com/photo-1621351123081-4236d03722e1?auto=format&fit=crop&q=80&w=400&h=600'
            ]);
        }
    }
}

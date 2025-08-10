# Digital Cookbook
Homework 5 for CISC 3140 <br>
A simple Node.js + MongoDB application for managing recipes. Supports creating, reading, updating, and deleting recipes.


[Verification Checks](https://docs.google.com/document/d/1da0peOrHEIGr0GCfNWDkkabN1M7mxjGLki_JURZhp6o/edit?usp=sharing)

## How to run: 
1) `cd digital-cookbook`
2) `node index.js` in your terminal

## How to connect to MongoDB Atlas (Cloud):
1) Go to your Atlas dashboard -> Clusters -> Connect -> Shell
2) Copy the connection string
3) Paste it in your terminal and press Enter
4) Enter your password when prompted

## Mongosh (MongoDB Shell) commands:
- `use digitalCookbookDB` : Switches to specified Database
- `show collections` : See all collections in the database
- `db.recipes.find().pretty()` : Find all documents in the recipes collection. pretty() formats the JSON so it's easier to read (indents and spaces).
- `db.recipes.findOne({ title: "Classic Tomato Soup" })` : Finds the first document/recipe where the title field matches "Classic Tomato Soup".
- `db.recipes.countDocuments({ title: "Classic Tomato Soup" })` : 
Counts how many documents in the collection match the given filter.
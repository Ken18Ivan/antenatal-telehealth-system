import express from "express";

const app = express();

// GET Request (Read) - Step 13
app.get("/api/notes", (req,res) => {                                          
    res.status(200).send("you got 20 notes");
});

// POST Request (Create) - Step 13
app.post("/api/notes", (req,res) => {                                          
    res.status(201).json({message:"post created successfully"});
});

// PUT Request (Update) - Step 13
app.put("/api/notes/:id", (req,res) => {                            
    // :id represents the specific note ID you want to update
    res.status(200).json({message:"post updated successfully"});    
});

// DELETE Request (Delete) - Step 13
app.delete("/api/notes/:id", (req,res) => {
    res.status(200).json({message:"post deleted successfully"});    
});

// Start the Server
app.listen(5001, () => {	
   console.log("Server started on PORT:", 5001);	
});
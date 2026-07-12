const mongoose = require("mongoose");
const chat  = require("./models/chat.js")



main().then(()=>{console.log("connection successful");
})
.catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
    
}

let chats1 = [
  {
    from: "neha",
    to: "priya",
    msg: "send your notes",
    created_at: new Date()
  },
  {
    from: "rahul",
    to: "amit",
    msg: "Let's meet at 5 PM",
    created_at: new Date()
  },
  {
    from: "priya",
    to: "neha",
    msg: "I'll send them tonight",
    created_at: new Date()
  },
  {
    from: "simran",
    to: "rohit",
    msg: "Happy Birthday!",
    created_at: new Date()
  },
  {
    from: "rohit",
    to: "simran",
    msg: "Thank you so much!",
    created_at: new Date()
  },
  {
    from: "ankit",
    to: "vikas",
    msg: "Can you help me with DSA?",
    created_at: new Date()
  },
  {
    from: "vikas",
    to: "ankit",
    msg: "Sure, let's study together.",
    created_at: new Date()
  },
  {
    from: "riya",
    to: "aditya",
    msg: "Where are you?",
    created_at: new Date()
  },
  {
    from: "aditya",
    to: "riya",
    msg: "I'm on my way.",
    created_at: new Date()
  },
  {
    from: "kiran",
    to: "pooja",
    msg: "Good Morning!",
    created_at: new Date()
  },
  {
    from: "pooja",
    to: "kiran",
    msg: "Good Morning! Have a nice day.",
    created_at: new Date()
  },
  {
    from: "aman",
    to: "deepak",
    msg: "Project submission is tomorrow.",
    created_at: new Date()
  },
  {
    from: "deepak",
    to: "aman",
    msg: "Thanks for reminding me.",
    created_at: new Date()
  },
  {
    from: "sakshi",
    to: "megha",
    msg: "Let's go shopping this weekend.",
    created_at: new Date()
  },
  {
    from: "megha",
    to: "sakshi",
    msg: "Sounds great!",
    created_at: new Date()
  },
  {
    from: "arjun",
    to: "kabir",
    msg: "Did you complete the assignment?",
    created_at: new Date()
  },
  {
    from: "kabir",
    to: "arjun",
    msg: "Yes, I'll share it with you.",
    created_at: new Date()
  },
  {
    from: "nisha",
    to: "tanya",
    msg: "Congratulations on your new job!",
    created_at: new Date()
  },
  {
    from: "tanya",
    to: "nisha",
    msg: "Thank you! I'm really excited.",
    created_at: new Date()
  },
  {
    from: "mohit",
    to: "akash",
    msg: "See you at the cricket match.",
    created_at: new Date()
  }
]

chat.insertMany (chats1)


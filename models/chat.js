const mongoose = require("mongoose");
const { kMaxLength } = require("node:buffer");
const { type } = require("node:os");
const { isModuleNamespaceObject } = require("node:util/types");

const chatschema = new mongoose.Schema({
    from : {type : String},
    to :{type:String},
    msg: {type:String,maxLength:50,},
    created_at:{type:Date}
})

const chat = mongoose.model("chat",chatschema)
module.exports = chat;
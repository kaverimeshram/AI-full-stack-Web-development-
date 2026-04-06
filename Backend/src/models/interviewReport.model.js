const mongoose = require('mongoose');


/**
 * - job description schema : String
 * - resume text: String
 * Self description : String
 * 
 * - matchScore: Number
 * 
 * Technical question : 
 * [{
 *               question : "",
 *              intention : "",
 *              answer : "",
 *         }]
 * Behavioral questions : [{
 *               question : "",
 *              intention : "",
 *              answer : "",
 *         }]
 * skills gaps : [{
 * skill : "",
 * severity : "",{
 *        type: String,
 *       enum: ['low', 'medium', 'high']
 * }
 * }]
 * preparaion plan : [{
 *     day: Number,
 *     focus: String,
 *     tasks: [String]
 * }]
 * 
 */


const interviewReoprtSchema =  new mongoose.Schema({
     jobDescription : {type: String, required: true},
     
})
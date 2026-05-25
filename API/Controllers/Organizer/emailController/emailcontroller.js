const readline = require('readline');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const {Subscriber} = require('../../../Models/subscriptionModels/subscriptionModels')
const organisationModel = require('../../../Models/OrganizerModels/organisationModel');
const User = require('../../../Models/UsersModels/userModel');

const transporter = nodemailer.createTransport({
    host : "smtp@gmail.com",
    port : 587,
    auth : {
        user : process.env.APP_EMAIL,
        pass : process.env.APP_PASSWORD
    },
})


// Function to get the number of IDs from the user
// function getNumberOfIDs() {
//   return new Promise((resolve, reject) => {
//     rl.question('Enter the number of IDs: ', (input) => {
//       const count = parseInt(input);
//       resolve(count);
//     });
//   });
// }

// Function to get array input from the user
// function getArrayInput() {
//   return new Promise((resolve, reject) => {
//     rl.question('Enter the IDs (separated by space): ', (input) => {
//       const entries = input.split(' ').map(entry => entry.trim());
//       const array = entries.map(entry => {
//         const [id , email] = entry.split(' ');
//         return {id: mongoose.Types.ObjectId(id),email };
//       });
//         resolve(array);
//     });
//   });
// }
//function to find email by ObjectIds
async function findEmailById(id) {
    const user = await User.findById(id);
    if (user) {
        return user.email;
    } else {
        throw new Error(`No user found for ObjectId: ${id}`);
    }
  }

  async function main(req,res) {
    try {
      //const array = await getArrayInput();
      const array = req.body;

      const count = array.length;
      const emailPromises = array.map(entry => findEmailById(entry.id));
      const emails = await Promise.all(emailPromises);
      const organizerid = req.params.organizerid;
      const subscriber = await Subscriber.findById({organizerid:organizerid});
      const found = await organisationModel.findById({_id:organizerid});
      // Send emails to the retrieved email addresses

      if(subscriber.currentEmailCount >= subscriber.emailLimit){
        res.send("You have reached your limit for sending mail. /n Please Buy new subscription plan for sending more mail.. /n THANK YOU")
      }else if(count <= subscriber.emailLimit-subscriber.currentEmailCount){
      const mailPromises = emails.map((email, index) => {
      const { id } = array[index];
    
        const mailOptions = {
            from :found.email,
            to :email,
            subject : `what you want to send`,
            text : announcement
        };
        transporter.sendMail(mailOptions);
    });
    await Promise.all(mailPromises);
    subscriber.currentEmailCount = subscriber.currentEmailCount + count;
    await subscriber.save();
    res.send("email sent successfully..") 
    }
    else{
        res.send(`no. of email ids you want to send have exceed the email limit. /n You can only send ${subscriber.emailLimit-subscriber.currentEmailCount}`);
    }
      rl.close();
    } catch (error) {
      console.error('Error:', error.message);
      rl.close();
    }
  }
  const sendingmail = async (req, res) => {
    try {
      await main(req,res);
    } catch (error) {
      console.error('Error:', error.message);
      res.status(500).send('An error occurred while sending emails');
    }
  };

  module.exports = sendingmail;
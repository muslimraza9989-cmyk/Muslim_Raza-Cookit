/**
 * Simple script to mark a user as admin by email.
 * Usage (PowerShell):
 *   PS> $env:MONGO_URI="your-mongo-uri"; node ./server/scripts/make-admin.js user@example.com
 * Or create a .env with MONGO_URI and run:
 *   PS> node ./server/scripts/make-admin.js user@example.com
 */
require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../src/models/User')
const { connectDb } = require('../src/config/db')

async function main() {
  const email = process.argv[2]
  if (!email) {
    console.error('Usage: node make-admin.js user@example.com')
    process.exit(1)
  }

  try {
    await connectDb()
    const user = await User.findOne({ email })
    if (!user) {
      console.error('User not found:', email)
      process.exit(2)
    }
    user.isAdmin = true
    await user.save()
    console.log(`User ${email} is now an admin.`)
    process.exit(0)
  } catch (err) {
    console.error('Error making admin:', err)
    process.exit(3)
  }
}

main()

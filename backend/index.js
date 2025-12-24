require('dotenv').config()

const express = require("express")
const cors = require('cors')
const cookies = require("cookie-parser")

const { logger } = require('./middlewares/logger.middleware')
const { errorHandler } = require('./middlewares/errorHandler.middleware')
const corsOptions = require('./config/corsOptions')

const dbConnect = require("./db/db.config")
const authRouter = require("./routes/auth.routes")
const adminRouter = require("./routes/admin.routes")
const transactionRouter = require("./routes/transaction.routes")
const budgetRouter = require("./routes/budget.routes")
const recurringTransaction = require("./routes/recurringTransaction.routes")

const cron = require("node-cron")
const { createScheduledTransaction } = require("./utils/addScheduledTransaction.utils")

const app = express()

/* ---------------- MIDDLEWARES ---------------- */
app.use(logger)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors(corsOptions))
app.use(cookies())

/* ---------------- ROUTES ---------------- */
app.use('/auth', authRouter)
app.use('/admin', adminRouter)
app.use('/transactions', transactionRouter)
app.use('/budgets', budgetRouter)
app.use('/recurringTransactions', recurringTransaction)

/* ---------------- CRON (ONLY ONCE) ---------------- */
cron.schedule(
    '0 0 * * *',
    createScheduledTransaction,
    {
        timezone: 'Asia/Kolkata'
    }
)

/* ---------------- ERROR HANDLER ---------------- */
app.use(errorHandler)

/* ---------------- START SERVER SAFELY ---------------- */
const PORT = process.env.PORT || 5000

async function startServer() {
    try {
        await dbConnect()
        app.listen(PORT, () => {
            console.log(`Listening on http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("Server startup failed:", error)
        process.exit(1)
    }
}

startServer()

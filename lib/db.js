// lib/db.js
import { Pool } from 'pg'

const pool = new Pool({
  user: 'kullanici ismi',
  host: 'localhost',
  database: 'dataismin',
  password: 'seninsifren',
  port: 'port no',
})

export default pool

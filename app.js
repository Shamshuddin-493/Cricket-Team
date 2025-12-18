const express = require('express')
const path = require('path')
const {open} = require('sqlite')
const sqlite3 = require('sqlite3')
const app = express()
app.use(express.json())
const dbPath = path.join(__dirname, 'cricketTeam.db')
let db = null

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server Running at http://localhost:3000/')
    })
  } catch (e) {
    console.log(`DB Error: ${e.message}`)
    process.exit(1)
  }
}

initializeDBAndServer()
const convertDbObjecttoResponseObject = dbObj => {
  return {
    playerId: dbObj.player_id,
    playerName: dbObj.player_name,
    jerseyNumber: dbObj.jersey_number,
    role: dbObj.role,
  }
}
//api1
app.get('/players/', async (req, res) => {
  const getPlayerQuery = `
    select * 
    from cricket_team
    `
  const playerList = await db.all(getPlayerQuery)
  res.send(playerList.map(player => convertDbObjecttoResponseObject(player)))
})
//api2
app.post('/players/', async (req, res) => {
  const playerDetails = req.body
  const {playerName, jerseyNumber, role} = playerDetails
  const addPlayerQuery = `
  insert into 
  cricket_team(player_name,jersey_number,role)values(
    '${playerName}','${jerseyNumber}','${role}'
  )
  `
  const dbResponse = await db.run(addPlayerQuery)
  const PlayerId = dbResponse.lastID
  res.send('Player Added to Team')
})
// api2   POST
// app.post('/players/', async (request, response) => {
//   const playerDetails = request.body
//   const {playerName, jerseyNumber, role} = playerDetails
//   const addPlayerQuery = `
// INSERT INTO
//  cricket_team(
//   player_name,
//   jersey_number,
//   role)values
//   (
//     '${playerName}',
//     ${jerseyNumber},
//     '${role}'
//   );`
//   const dbResponse = await db.run(addPlayerQuery)
//   const PlayerId = dbResponse.lastID
//   response.send('Player Added to Team')
// })
//api3
app.get('/players/:playerId/', async (req, res) => {
  const {playerId} = req.params
  const getPlayerQuery = `
  select *
  from cricket_team
  where player_id='${playerId}'`
  const player = await db.get(getPlayerQuery)
  res.send(convertDbObjecttoResponseObject(player))
})

// api4 PUT
app.put('/players/:playerId/', async (request, response) => {
  const {playerId} = request.params
  const playerDetails = request.body
  const {playerName, jerseyNumber, role} = playerDetails
  const updatePlayerQuery = `
    UPDATE
      cricket_team
    SET
    player_name='${playerName}',
    jersey_number='${jerseyNumber}',
    role='${role}'
  where player_id=${playerId};`

  await db.run(updatePlayerQuery)
  response.send('Player Details Updated')
})

// api5 DEL
app.delete('/players/:playerId/', async (request, response) => {
  const {playerId} = request.params
  const deletePlayerQuery = `
    DELETE FROM
      cricket_team
    WHERE
      player_id = ${playerId};`
  await db.run(deletePlayerQuery)
  response.send('Player Removed')
})
module.exports = app

// const express = require('express')
// const path = require('path')
// const {open} = require('sqlite')
// const sqlite3 = require('sqlite3')
// const app = express()
// app.use(express.json())
// const dbPath = path.join(__dirname, 'cricketTeam.db')

// let db = null

// const initializeDBAndServer = async () => {
//   try {
//     db = await open({
//       filename: dbPath,
//       driver: sqlite3.Database,
//     })
//     app.listen(3000, () => {
//       console.log('Server Running at http://localhost:3000/')
//     })
//   } catch (e) {
//     console.log(`DB Error: ${e.message}`)
//     process.exit(1)
//   }
// }

// initializeDBAndServer()
// const convertDbObjecttoResponseObject = dbObj => {
//   return {
//     playerId: dbObj.player_id,
//     playerName: dbObj.player_name,
//     jerseyNumber: dbObj.jersey_number,
//     role: dbObj.role,
//   }
// }
// // api1  GET
// app.get('/players/', async (request, response) => {
//   const getPlayerQuery = `
//     SELECT *
//     FROM
//     cricket_team`
//   const playerList = await db.all(getPlayerQuery)
//   response.send(
//     playerList.map(player => convertDbObjecttoResponseObject(player)),
//   )
// })

// // api2   POST
// app.post('/players/', async (request, response) => {
//   const playerDetails = request.body
//   const {playerName, jerseyNumber, role} = playerDetails
//   const addPlayerQuery = `
// INSERT INTO
//  cricket_team(
//   player_name,
//   jersey_number,
//   role)values
//   (
//     '${playerName}',
//     ${jerseyNumber},
//     '${role}'
//   );`
//   const dbResponse = await db.run(addPlayerQuery)
//   const PlayerId = dbResponse.lastID
//   response.send('Player Added to Team')
// })

// // /api3  GET
// app.get('/players/:playerId/', async (request, response) => {
//   const {playerId} = request.params
//   const getPlayerQuery = `
//     SELECT *
//     FROM
//     cricket_team
//     where
//      player_id=${playerId};`
//   const player = await db.get(getPlayerQuery)
//   response.send(convertDbObjecttoResponseObject(player))
// })

// // api4 PUT
// app.put('/players/:playerId/', async (request, response) => {
//   const {playerId} = request.params
//   const playerDetails = request.body
//   const {playerName, jerseyNumber, role} = playerDetails
//   const updatePlayerQuery = `
//     UPDATE
//       cricket_team
//     SET
//     player_name='${playerName}',
//     jersey_number='${jerseyNumber}',
//     role='${role}'
//   where player_id=${playerId};`

//   await db.run(updatePlayerQuery)
//   response.send('Player Details Updated')
// })

// // api5 DEL
// app.delete('/players/:playerId/', async (request, response) => {
//   const {playerId} = request.params
//   const deletePlayerQuery = `
//     DELETE FROM
//       cricket_team
//     WHERE
//       player_id = ${playerId};`
//   await db.run(deletePlayerQuery)
//   response.send('Player Removed')
// })
// module.exports = app

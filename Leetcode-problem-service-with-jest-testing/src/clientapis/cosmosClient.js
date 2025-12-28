const {COSMOS_KEY,COSMOS_URL} = require('../config/server.config')
const {CosmosClient}=require('@azure/cosmos')

const databaseId="logging-store"
const containerId="error-logs"


const client = new CosmosClient({
  endpoint: COSMOS_URL,
  key: COSMOS_KEY
});
const database=client.database(databaseId)
const container=database.container(containerId)


//Add
async function logToCosmosDB(level,message) {
    try {//structure of the document we'll store in cosmos db
        await container.items.create({
            timeStamp: new Date().toISOString(),
            level:level,
            message:message
        })
        console.log("log entery created in Cosmos DB")
        
    } catch (error) {
        console.log("error logging to cosmos db",error)
        
    }
}

module.exports={logToCosmosDB};
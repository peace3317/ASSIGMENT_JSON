const{MongoClient}=require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
client.connect()
.then(()=>{
    console.log('connected to mongoDB')
})
.catch(()=>{
    console.log(' error connecting to mongoDB')
})

.finally(()=>{
    client.close();
});
async function run() {
    try{
        await client.connect();
        console.log('connected to mongoDB');
        // const db= client.db('test');
        // const peace=db.collection('peace');
        // const result=await peace.insertOne({name:'huseen',age:55,depatrments:'computer sceince',year:6})
        // console.log('inserted document with _id:',result.insertedId);
       
       
       
        const db= client.db('test');
        const peace=db.collection('peace');
        const insertManyResult = await peace.insertMany([
      { name: 'Amina', age: 22, department: 'Computer Science', year: 2 },
      { name: 'Ali', age: 25, department: 'Software Engineering', year: 3 },
      { name: 'Fatima', age: 24, department: 'Information Technology', year: 4 },
    ]);
    

     
    // const updateManyResult = await peace.updateMany(
    //   {},{ $set: { status:'active' } }
    // );
    // console.log('Updated many documents:', updateManyResult.modifiedCount);

 
    



    // const deleteOneResult = await peace.deleteOne({ name: 'Fatima' });
    // console.log('Deleted one document:', deleteOneResult.deletedCount);

 
    

    // const deleteManyResult = await peace.deleteMany({ year: { $gte: 5 } });
    // console.log('Deleted many documents:', deleteManyResult.deletedCount);

   
    

    
    

    }
    catch(err){
        console.error('error connecting to mongoDB')
    }
    finally{
        await client.close();
    }
}
run();
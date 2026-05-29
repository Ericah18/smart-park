const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // Ready for future login logic!

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sims'
});

db.connect((error) => {
    if (error) {
        console.error('Database connection failed:', error.stack);
    } else {
        console.log('Connected to database');
    }
});

// --- ROUTES ---

// 1. Add Spare Parts
app.post('/sparepart', (req, res) => {
    const { id, name, category, quantity, unitprice, totalprice } = req.body;
    const sql = 'INSERT INTO spare_part(id, name, category, quantity, unitprice, totalprice) VALUES(?,?,?,?,?,?)';
    
    db.query(sql, [id, name, category, quantity, unitprice, totalprice], (error, result) => {
        if (error) {
            return res.status(500).json({ message: 'Error inserting spare part', error });
        }
        res.status(201).json({ message: 'Spare part added successfully' });
    });
});

// 2. Stock In
app.post('/stockin', (req, res) => {
    const { id, spare_part_id, stockinquantity, stockindate } = req.body;
    const sql = 'INSERT INTO stock_in(id, spare_part_id, stockinquantity, stockindate) VALUES(?,?,?,?)';
    
    db.query(sql, [id, spare_part_id, stockinquantity, stockindate], (error, result) => {
        if (error) {
            return res.status(500).json({ message: 'Error during stock in', error });
        }
        res.status(201).json({ message: 'Stock updated (In)' });
    });
});

// 3. Stock Out
app.post('/stockout', (req, res) => {
    const { id, spare_part_id, stockoutquantity, stockoutunitprice, stockouttotalprice, stockoutdate } = req.body;
    const sql = 'INSERT INTO stock_out(id, spare_part_id, stockoutquantity, stockoutunitprice, stockouttotalprice, stockoutdate) VALUES(?,?,?,?,?,?)';
    
    db.query(sql, [id, spare_part_id, stockoutquantity, stockoutunitprice, stockouttotalprice, stockoutdate], (error, result) => {
        if (error) {
            return res.status(500).json({ message: 'Error during stock out', error });
        }
        res.status(201).json({ message: 'Stock updated (Out)' });
    });
});

// 4. User Registration (Fixed Bcrypt)
app.post('/users', async (req, res) => {
    const { username, password } = req.body;        
        const passwordHash = await bcrypt.hash(password, 10);
        const sql = 'INSERT INTO users(username, password) VALUES(?,?)';
        db.query(sql, [username, passwordHash], (error, result) => {
            if (error) {
                return res.status(500).json({ message: 'Error creating user'});
            }else{
            res.status(201).json({ message: 'User registered successfully' });
        }
        });
    } 
)
  app.get('/stockout/:id', (req,res)=>{
    const {id} = req.params;
    const sql = 'SELECT * FROM stock_out WHERE id=?';
    db.query(sql, [id], (error,result) =>{
        if(error){
            return res.status(500).json({msg:'Action cannot be completed'});
        }else{
return res.status(200).json({msg:'Action completed'})
        }
        })
    })
 
    app.put('/update_stockout/:id', (req,res) =>{
        const {id} = req.params;
        const{spare_part_id, stockoutquantity, stockoutunitprice, stockouttotalprice, stockoutdate} = req.body;
        const sql = 'UPDATE stock_out SET spare_part_id=?, stockoutquantity=?, stockoutunitprice=?, stockouttotalprice=?, stockoutdate=? WHERE id=?';
        db.query(sql, [spare_part_id, stockoutquantity, stockoutunitprice, stockouttotalprice, stockoutdate, id], (error,result) =>{
            if(error){
                return res.status(500).json({msg:'Work cannot be Done'});
            }else{
                return res.status(200).json({msg:'Work Done'});
            }
        })
    })

    app.delete('/delete_stockout/:id', (req,res) =>{
        const{id} = req.params;
        const sql = 'DELETE FROM stock_out WHERE id=?';
        db.query(sql, [id], (error,result) =>{
            if(error){
                return res.status(500).json({msg:'Not performed'});

            }else{
                return res.status(200).json({msg:"Performed"});
            }
        })
    })
app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
});
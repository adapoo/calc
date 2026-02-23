```bash
python3 -m .venv venv
pip install flask flask-cors pymysql bcrypt python-dotenv
source .venv/bin/activate
cd frontend
npm install
cd .. 
```

to run auth do 
```bash
cd backend
source .venv/bin/activate
python3 app.py
```
the wvebsite do
```bash
cd frontend
npm run dev
```

you will need a mysql database with
```mysql
CREATE DATABASE fraver_db;

USE fraver_db;

CREATE TABLE brukere (
    id INT AUTO_INCREMENT PRIMARY KEY,
    brukernavn VARCHAR(100) NOT NULL UNIQUE,
    passord VARCHAR(255) NOT NULL
);
``` 

cahnge the password ect

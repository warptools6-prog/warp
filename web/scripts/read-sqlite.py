import sqlite3
import os

dbs = [
    r"C:\Users\mrwhite\.codex\goals_1.sqlite",
    r"C:\Users\mrwhite\.codex\memories_1.sqlite",
    r"C:\Users\mrwhite\.codex\state_5.sqlite"
]

def check_db(db_path):
    if not os.path.exists(db_path):
        print(f"{db_path} does not exist.")
        return
        
    print(f"\n========================================")
    print(f"DATABASE: {os.path.basename(db_path)}")
    print(f"========================================")
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    
    for table_name in [t[0] for t in tables]:
        print(f"\nTable: {table_name}")
        cursor.execute(f"PRAGMA table_info({table_name});")
        cols = [c[1] for c in cursor.fetchall()]
        print(f"Columns: {cols}")
        
        try:
            cursor.execute(f"SELECT * FROM {table_name} LIMIT 10;")
            rows = cursor.fetchall()
            print(f"Rows count (up to 10): {len(rows)}")
            for idx, r in enumerate(rows):
                print(f"  Row {idx + 1}: {r}")
        except Exception as e:
            print(f"  Error reading rows: {e}")
            
    conn.close()

for db in dbs:
    check_db(db)

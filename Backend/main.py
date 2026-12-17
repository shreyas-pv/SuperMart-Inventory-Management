from fastapi import FastAPI, Depends
from models import product
from database import session, engine

import database_models
from sqlalchemy.orm import Session

#object
app = FastAPI()


#creating the table 
database_models.Base.metadata.create_all(bind=engine)

@app.get("/")
def greet():
    return "welcome"


products = [
    product(id=1, name="Smartphone", description="A smartphone", price=699.99, quantity=9),
    product(id=2, name="Laptop", description="A powerful laptop", price=999.99, quantity=30),
    product(id=3, name="Blue Ink Pen", description="A blue ink pen", price=1.99, quantity=100),
    product(id=4, name="Wooden Table", description="A wooden table", price=199.99, quantity=20)
]

#we need the db.session when we need to connect to db there are so many functions 
#we cant open and close it everytime we use it so FastApi provides the Dependency injecting 
#**** Dependency injecting ****
def get_db():
    db = session()
    #waiting for others to use it 
    try: 
        yield db
    finally:
        db.close()


#adding these products to db
def init_db():
    db=session()

    count=db.query(database_models.Product).count
    if count ==0:
        for product in products:
            db.add(database_models.Product(**product.model_dump()))      # ** ->unpacking, bcz model_dump = give dictonary

        db.commit()

init_db()






#getting all the products 
@app.get("/products")
def get_all_products(db: Session = Depends(get_db)):
    db_products = db.query(database_models.Product).all()
    return db_products


#getting all the products with the id 
@app.get("/product/{id}")
def get_product_by_id(id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == id).first()
    if db_product:
        return db_product
    
    return "product not found"


#adding products 
@app.post("/product")
def add_products(product: product, db: Session = Depends(get_db)):
    db.add(database_models.Product(**product.model_dump()))
    db.commit()
    return product


#updating the products 
@app.put("/product")
def update_products(id: int, product: product, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == id).first()
    if db_product:
        db_product.name = product.name
        db_product.description = product.description
        db_product.price = product.price
        db_product.quantity = product.quantity
        db.commit()
        return "product updated successfully"
    else:
        return "no product found"    


#deleting the product 
@app.delete("/product/{id}")
def delete_product(id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(database_models.Product.id == id).first()
    if db_product:
        db.delete(db_product)
        db.commit()
        return "product deleted"
    
    else:
        return "product not found"


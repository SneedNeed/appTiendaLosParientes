class ProductSearcher{
    
    products;
    constructor(){
        const defaultProducts = [
            new Product("Platano", 2000, 0, ["Verde","Amarillo"], 85),
            new Product("Banano", 800, 0, [], 60),
            new Product("Tomate", 1500, 0, [], 85),
            new Product("Tomate (Medio kilo)", 4000, 0, [], 60),
            new Product("Tomate (Kilo)", 8000, 0, [], 55),
            new Product("Cebolla morada", 1500, 0, [], 70),
            new Product("Cebolla morada (Medio kilo)", 4000, 0, [], 50),
            new Product("Cebolla morada (Kilo)", 8000, 0, [], 40),
            new Product("Cebolla blanca", 2000, 0, [], 65),
            new Product("Cebolla blanca (Medio kilo)", 3500, 0, [], 45),
            new Product("Cebolla blanca (Kilo)", 7000, 0, [], 35),
            new Product("Cebolla larga", 1000, 0, [], 60),
            new Product("Ajo", 800, 0, [], 60),
            new Product("Papa", 0, 2, [], 90),
            new Product("Papa (Kilo)", 6000, 0, [], 60),
            new Product("Papa (Medio kilo)", 3000, 0, [], 70),
            new Product("Papa criolla", 0, 2, [], 50),
            new Product("Papa criolla (Kilo)", 11000, 0, [], 30),
            new Product("Papa criolla (Medio kilo)", 5500, 0, [], 35),
            new Product("Yuca", 0, 2, [], 70),
            new Product("Yuca (Medio kilo)", 3000, 0, [], 50),
            new Product("Yuca (Kilo)", 6000, 0, [], 45),
            new Product("Ñame", 0, 2, [], 40),
            new Product("Ñame (Medio kilo)", 5000, 0, [], 25),
            new Product("Ñame (Kilo)", 10000, 0, [], 20),
            new Product("Zanahoria", 2000, 0, [], 65),
            new Product("Zanahoria (Medio kilo)", 3000, 0, [], 45),
            new Product("Zanahoria (Kilo)", 6000, 0, [], 40),
            new Product("Mazorca", 1500, 0, [], 40),
            new Product("Pimenton", 2000, 0, ["Rojo","Verde"], 45),
            new Product("Papaya", 0, 2, []),
            new Product("Coco", 8500, 0, [], 45),
            new Product("Limon", 500, 0, [], 65),
            new Product("Piña", 0, 2, []),
            new Product("Habichuela", 0, 2, [], 30),
            new Product("Habichuela (Medio kilo)", 5500, 0, []),
            new Product("Habichuela (Kilo)", 11000, 0, []),
            new Product("Aji dulce", 2000, 0, [], 50),
            new Product("Aji dulce (Medio kilo)", 6000, 0, []),
            new Product("Aji dulce (Kilo)", 12000, 0, []),
            new Product("Pepino", 4000, 0, [], 30),
            new Product("Berenjena", 0, 2, []),
            new Product("Lechuga", 0, 2, [], 35),
            new Product("Lechuga Crespa", 4500, 0, []),
            new Product("Cilantro", 1000, 0, [], 45),
            new Product("Apio", 1000, 0, []),
            new Product("Tomate de arbol", 0, 2, [], 25),
            new Product("Tomate de arbol (Medio kilo)", 4000, 0, []),
            new Product("Tomate de arbol (Kilo)", 8000, 0, []),
            new Product("Brocoli", 0, 2, []),
            new Product("Remolacha", 0, 2, []),
            new Product("Remolacha (Medio kilo)", 3500, 0, []),
            new Product("Remolacha (Kilo)", 7000, 0, []),
            new Product("Maracuya", 0, 2, []),
            new Product("Maracuya (Medio kilo)", 5500, 0, []),
            new Product("Maracuya (Kilo)", 11000, 0, []),
            new Product("Manzana", 3000, 0, ["Roja","Verde"], 30),
            new Product("Fresa", 7000, 0, []),
            new Product("Pera", 3000, 0, []),
            new Product("Uva", 0, 2, []),
            new Product("Naranja", 800, 0, [], 40),
            new Product("Patilla", 25000, 0, []),
            new Product("Corozo", 10000, 0, []),
            new Product("Mango", 3000, 0, [], 35),
            new Product("Aguacate", 0, 2, [], 55),
            new Product("Taco de galleta", 2500, 0, []),
            new Product("Taco de galleta Entero", 10500, 0, []),
            new Product("Huevo", 800, 0, [], 95),
            new Product("Anaquel de Huevos", 20000, 0, [], 40),
            new Product("Arroz", 3000, 0, ["Normal","Leopardo"], 85),
            new Product("Arroz premium", 4000, 0, [], 40),
            new Product("Arroz de Coco", 4000, 0, [], 35),
            new Product("Maiz Pira", 4000, 0, []),
            new Product("Lentejas", 3500, 0, [], 40),
            new Product("Frijoles", 4000, 0, [], 40),
            new Product("Harina", 3500, 0, ["Pan","Trigo"], 70),
            new Product("Harina Pan Grande", 6500, 0, [], 50),
            new Product("Papel Higienico", 3500, 0, [], 70),
            new Product("Servilleta", 4000, 0, []),
            new Product("Papel de cocina", 6000, 0, []),
            new Product("Jengibre", 0, 2, []),
            new Product("Jengibre (Kilo)", 20000, 0, []),
            new Product("Bollo Limpio", 1600, 0, []),
            new Product("Bollo", 3000, 0, ["Mazorca","Coco"]),
            new Product("Panela", 6500, 0, [], 60),
            new Product("Vinagre de Manzana", 5000, 0, []),
            new Product("Vinagre Respi", 3500, 0, []),
            new Product("Vinagre Blanco Grande", 10000, 0, []),
            new Product("Vinagre Blanco", 3000, 0, []),
            new Product("Vinagre Blanco Pequeño", 3000, 0, []),
            new Product("Esencia de Kola", 4000, 0, []),
            new Product("Compota", 3500, 0, ["Manzana","Pera"]),
            new Product("Pan", 1000, 0, ["Queso","Sal","Leche"], 85),
            new Product("Leche", 7500, 0, ["Entera","Deslactosada"], 80),
            new Product("Lucky", 9500, 0, ["Azul","Verde"], 70),
            new Product("Malboro", 9000, 0, ["Dorado","Rojo"], 65),
            new Product("LyM", 7000, 0, [], 55),
            new Product("Rothmans", 8000, 0, [], 40),
            new Product("Baterias", 8000, 0, ["AA","AAA"]),
            new Product("Bateria sencilla", 3500, 0, ["AA","AAA"]),
            new Product("Festival", 2000, 0, ["Vainilla","Chocolate","Fresa","Limon"], 50),
            new Product("Galleta de milo", 2000, 0, [], 40),
            new Product("Oreo", 2000, 0, [], 45),
            new Product("Cocosette", 2500, 0, [], 40),
            new Product("Tosh Miel", 1500, 0, [], 30),
            new Product("Club Social", 1500, 0, ["Original","Integral"], 40),
            new Product("Galleta Wafers Vainilla", 1500, 0, []),
            new Product("Chokis", 2000, 0, ["Normal","Rojo","Azul","Negro"], 40),
            new Product("Bocadillo", 1000, 0, [], 45),
            new Product("Bocadillo Barra", 3500, 0, []),
            new Product("Mani Moto", 2000, 0, ["Normal","Limon"], 50),
            new Product("Electrolit", 10000, 0, ["FresaKiwi","Maracuya","Mora Azul","Fresa","Mandarina"], 30),
            new Product("Pedialite", 13000, 0, ["Uva","Manzana","Coco","Fresa"]),
            new Product("Maizena", 4800, 0, [], 30),
            new Product("Maizena Buñuelos", 8500, 0, []),
            new Product("Maizena Natilla", 8500, 0, []),
            new Product("Panelada de Limon", 2000, 0, []),
            new Product("Frutiño", 1000, 0, ["Sin Sabor","Fresa","Mora","Mango","Piña","Cereza","Limon","Mandarina"], 40),
            new Product("Chococono", 4500, 0, []),
            new Product("Bocatto", 7500, 0, []),
            new Product("Aloha", 3500, 0, ["Limon","Lulo Tajin"]),
            new Product("Aloha de Raspado Kola", 7000, 0, []),
            new Product("Tosh", 3500, 0, ["Piña","Fresa"], 30),
            new Product("Artesanal", 4500, 0, ["Mora","Mandarina","3 Leches"]),
            new Product("Helado", 4500, 0, ["Galleta de Arequipe","Galleta Napolitana","Vasito","Galleta de Pasas"], 50),
            new Product("Helado Jet", 6500, 0, []),
            new Product("Polet", 7500, 0, ["Frutos del Bosque","Cookies and Cream"], 40),
            new Product("Helado de Coco", 3000, 0, []),
            new Product("Helado de Guanabana", 3000, 0, []),
            new Product("Helado de Ron con Pasas", 3000, 0, []),
            new Product("Helado de Chocolisto", 3500, 0, []),
            new Product("Helado de Galleta Jumbo de mani", 5000, 0, []),
            new Product("Aceite Premier Pequeño", 13500, 0, [], 30),
            new Product("Aceite Premier Grande", 24000, 0, [], 25),
            new Product("Aceite Diana Pequeño", 4000, 0, [], 70),
            new Product("Aceite Diana Grande", 12500, 0, [], 40),
            new Product("Aceite Diana Mediano", 7000, 0, [], 55),
            new Product("Vive 100", 3500, 0, ["Verde","Rojo","Azul","Blanco"]),
            new Product("Nectar Cajita", 3000, 0, ["Pera","Manzana"], 35),
            new Product("Nectar 300 ml", 3500, 0, ["Manzana","Pera"]),
            new Product("Nectar 1 L", 9000, 0, ["Manzana","Pera"]),
            new Product("Queso", 0, 2, [], 45),
            new Product("Queso (Medio kilo)", 16000, 0, [], 75),
            new Product("Queso (Kilo)", 32000, 0, [], 75),
            new Product("Detodito Pequeño", 3500, 0, ["Mix","Natural","Limon","BBQ","Flaminhot","Pollo Parrillero"], 60),
            new Product("Detodito Grande", 10500, 0, ["Mix","Natural","Limon","BBQ"], 30),
            new Product("Detodito Mega", 4500, 0, ["Mix","Natural","Limon","BBQ"], 35),
            new Product("Doritos Pequeño", 3500, 0, ["Normal","Flamin Hot","Limon"], 55),
            new Product("Doritos Grande", 10500, 0, [], 30),
            new Product("Golpe con Todo Pequeño", 3500, 0, [], 45),
            new Product("Golpe con Todo Grande", 9500, 0, [], 25),
            new Product("Papita Pequeña", 3000, 0, ["Limon","Mayonesa Rizadas","Mayonesa Margarita"], 60),
            new Product("Papitas de Limon Grande", 9500, 0, [], 30),
            new Product("Papita de Pollo Pequeña", 3500, 0, [], 55),
            new Product("Papita Grande", 9500, 0, ["Pollo","Natural","Mayonesa Rizadas","Mayonesa Margarita","Tomate"], 35),
            new Product("Papita Natural Pequeña", 3500, 0, [], 55),
            new Product("Papita Tomate Pequeño", 3000, 0, [], 50),
            new Product("Papita", 9500, 0, ["Alitas BBQ","Sal Marina"], 35),
            new Product("Papita Anillos de cebolla", 3500, 0, [], 45),
            new Product("Natu Chips Pequeño", 3000, 0, ["Platano Verde","Platano Amarillo"], 40),
            new Product("Natu Chips Grande", 9000, 0, ["Platano Verde","Platano Amarillo"], 20),
            new Product("Choclitos Pequeño", 3000, 0, [], 50),
            new Product("Choclitos Grande", 9000, 0, [], 25),
            new Product("Cheetos Pequeños", 3000, 0, [], 50),
            new Product("Palomitas Mecato", 3000, 0, [], 35),
            new Product("Cheetos Boliqueso Pequeño", 3000, 0, [], 50),
            new Product("Cheetos Boliqueso Grande", 9000, 0, [], 25),
            new Product("Cheetos Trissitos", 3000, 0, [], 40),
            new Product("Tozineta Mecato Pequeño", 3000, 0, []),
            new Product("Cheese Tris Pequeño", 3000, 0, []),
            new Product("Yupis", 3000, 0, [], 40),
            new Product("Gudiz", 3000, 0, [], 40),
            new Product("Tortillas x 8", 9500, 0, []),
            new Product("Browni", 4800, 0, ["Chocolate","Arequipe"], 35),
            new Product("Brownie de Chocoramo", 4800, 0, [], 35),
            new Product("Ponque de Tres Leches", 9500, 0, []),
            new Product("Ponque de Vainilla", 7500, 0, []),
            new Product("Miga de Pan", 8000, 0, []),
            new Product("Bimbolete de Vainilla", 3000, 0, []),
            new Product("Pan Tajado Blanco BimBo", 8500, 0, [], 45),
            new Product("Pan Tajado Blanco Lalo", 6500, 0, [], 35),
            new Product("Pan Tajado Integral", 11500, 0, [], 20),
            new Product("Pan Tajado FrutiCereal", 11500, 0, [], 15),
            new Product("Galleta punto Rojo", 1000, 0, []),
            new Product("Pan de Queso Cheddar", 2200, 0, [], 25),
            new Product("Pan de Jamon y Queso", 2200, 0, [], 25),
            new Product("Pan de Bocadillo", 2200, 0, [], 25),
            new Product("Klim", 2000, 0, [], 40),
            new Product("Klim Grande", 26000, 0, [], 20),
            new Product("Trigo Miel", 2500, 0, []),
            new Product("Choco Listo", 1500, 0, []),
            new Product("Choco Krispi", 2000, 0, []),
            new Product("Zucarita", 2000, 0, []),
            new Product("Zucarita Grande", 7000, 0, []),
            new Product("Froot Loops", 7000, 0, []),
            new Product("SunTea", 2000, 0, ["Frutos Rojos","Maracuya","Durazno"]),
            new Product("Salsa Bechamel", 6500, 0, []),
            new Product("Salsa Carbonara", 6500, 0, []),
            new Product("Crema Marinera", 6500, 0, []),
            new Product("Sobre de Sopa Ajiaco", 6500, 0, []),
            new Product("Sobre de Sopa Sancocho", 6500, 0, []),
            new Product("Sobre de Gallina de Fideos", 3500, 0, []),
            new Product("Salsa", 3500, 0, ["Negra","Mostaza","Tomate","Mayonesa","BBQ","BBQ Ahumada","Rosada"], 55),
            new Product("Salsa Pequeña", 500, 0, ["Negra","Mostaza"], 45),
            new Product("Salsa de Tomate Grande", 14000, 0, [], 30),
            new Product("Salsa Mayonesa Grande", 14500, 0, [], 25),
            new Product("Pasta de Tomate", 8500, 0, ["Fruco","Constancia"]),
            new Product("Mermelada", 7500, 0, ["Fresa","Mora","Piña"]),
            new Product("Salsa de Ajo", 7500, 0, []),
            new Product("Salsa de Ajo Pequeño", 500, 0, []),
            new Product("Milo Pequeño", 1500, 0, [], 55),
            new Product("Milo Mediano", 13500, 0, [], 35),
            new Product("Milo Grande", 25000, 0, [], 25),
            new Product("Taco de Galleta Ducales", 4500, 0, []),
            new Product("Cafe Sello Rojo Pequeño", 3500, 0, [], 70),
            new Product("Cafe Sello Rojo Mediano", 9500, 0, [], 40),
            new Product("Cafe Sello Rojo Grande", 16000, 0, [], 30),
            new Product("Cafe Sello Rojo +", 30000, 0, []),
            new Product("Spaghetti Doria", 3000, 0, [], 50),
            new Product("Spaghetti Doria (Grande)", 6000, 0, [], 35),
            new Product("Lasaña", 11000, 0, []),
            new Product("Fideo", 2000, 0, [], 40),
            new Product("Macarroncito", 3000, 0, [], 40),
            new Product("Conchitas", 3000, 0, []),
            new Product("Spaghetti Penne", 9000, 0, []),
            new Product("Colcafe Grande", 32000, 0, []),
            new Product("Colcafe Pequeño", 2000, 0, [], 45),
            new Product("Nescafe Pequeño", 400, 0, []),
            new Product("Nescafe Tarro", 16000, 0, []),
            new Product("Insta Cream", 400, 0, []),
            new Product("Mezclao", 500, 0, []),
            new Product("Mieltertos", 3000, 0, []),
            new Product("Colcafe de Taro Grande", 30000, 0, []),
            new Product("Colcafe de Taro Pequeño", 16000, 0, []),
            new Product("Colcafe", 2500, 0, ["Cappucino","Vainilla","Mocca","Clasico"], 50),
            new Product("Lechera Grande", 11500, 0, [], 35),
            new Product("Lechera Pequeña", 4500, 0, [], 40),
            new Product("Lecherita lata", 16500, 0, []),
            new Product("Pan x 6", 2500, 0, ["Queso","Mantequilla","Bocadillo"], 40),
            new Product("Pan x 5 de Mantequilla", 3500, 0, []),
            new Product("Sal", 2500, 0, [], 75),
            new Product("Azucar", 3500, 0, ["Normal","Morena"], 85),
            new Product("Stella Artois", 6000, 0, []),
            new Product("Smirnoff", 10500, 0, ["Original","Green Apple"]),
            new Product("Heineken", 3500, 0, [], 45),
            new Product("Heineken Six Pack", 21000, 0, [], 25),
            new Product("Corona", 6000, 0, [], 45),
            new Product("Corona Six Pack", 36000, 0, [], 25),
            new Product("Corona Lata", 4000, 0, [], 40),
            new Product("Corona Lata Six Pack", 24000, 0, [], 25),
            new Product("Coronita", 4000, 0, [], 40),
            new Product("Coronita Six Pack", 24000, 0, [], 20),
            new Product("Costeñita", 3000, 0, [], 60),
            new Product("Costeña Lata", 3500, 0, [], 55),
            new Product("Costeña Lata Six Pack", 21000, 0, [], 35),
            new Product("Aguila", 3000, 0, [], 70),
            new Product("Aguila Lata", 3500, 0, [], 65),
            new Product("Aguila Lata Six Pack", 21000, 0, [], 40),
            new Product("Club Colombia", 4500, 0, [], 50),
            new Product("Club Colombia Lata", 4500, 0, [], 45),
            new Product("Club Colombia Lata Six Pack", 27000, 0, [], 30),
            new Product("Andina Lata", 3000, 0, ["Normal","Light"], 55),
            new Product("Andina Lata Six Pack", 18000, 0, ["Normal","Light"], 30),
            new Product("Miller Lite", 3000, 0, [], 30),
            new Product("Manguera", 3500, 0, []),
            new Product("Chorizo x 2", 5500, 0, [], 40),
            new Product("Chorizo x 5", 14500, 0, []),
            new Product("Butifarra", 0, 0, []),
            new Product("Salchicha Super Ranchera x2", 8000, 0, [], 45),
            new Product("Salchicha Super Perro Zenu x 2", 8500, 0, []),
            new Product("Salchicha Tradicional x 9 Zenu", 9500, 0, []),
            new Product("Ranchera x 2", 8000, 0, []),
            new Product("Ranchera x 5", 8000, 0, []),
            new Product("Ranchera Premium", 0, 0, []),
            new Product("Salchichon", 0, 2, [], 40),
            new Product("Salchichon de Pollo", 0, 2, []),
            new Product("Mortadela x 15 zenu", 9500, 0, []),
            new Product("Jamon zenu x 11", 14000, 0, []),
            new Product("Jamon de cerdo x 5", 8000, 0, []),
            new Product("Jamon de cerdo x 11", 17500, 0, []),
            new Product("Crema de leche", 7000, 0, []),
            new Product("Suero Costeño Pequeño", 4000, 0, []),
            new Product("Suero Costeño Grande", 0, 0, []),
            new Product("Suero Klarens Pequeño", 8500, 0, []),
            new Product("Suero Klarens Grande", 16000, 0, []),
            new Product("Jugo Hit de Cajita Mango", 2500, 0, [], 55),
            new Product("Jugo Hit de Cajita Mora", 2500, 0, [], 55),
            new Product("Jugo Hit de Cajita Frutas Tropicales", 2500, 0, [], 50),
            new Product("Jugo Hit Personal de Mango", 4000, 0, [], 50),
            new Product("Jugo Hit Personal de Mora", 4000, 0, [], 50),
            new Product("Jugo Hit Personal de Lulo", 4000, 0, [], 45),
            new Product("Jugo Hit Personal de Naranja Piña", 4000, 0, [], 45),
            new Product("Jugo Hit Personal de Frutas Tropicales", 4000, 0, [], 45),
            new Product("Jugo Hit 1 L de Mango", 6000, 0, [], 40),
            new Product("Jugo Hit 1 L de Mora", 6000, 0, [], 40),
            new Product("Jugo Hit 1 L de Frutas Tropicales", 6000, 0, [], 35),
            new Product("Jugo Hit 1 L de Naranja Piña", 6000, 0, [], 35),
            new Product("Powerade", 4500, 0, [], 40),
            new Product("Powerade Frutas Tropicales", 4500, 0, []),
            new Product("Fuzetea", 4000, 0, []),
            new Product("Mr Tea Durazno", 3500, 0, []),
            new Product("Mr Tea Limon", 3500, 0, []),
            new Product("Hatsu Tea Blanco", 6000, 0, [], 30),
            new Product("Hatsu Tea Amarillo", 6000, 0, [], 30),
            new Product("Hatsu Tea Rojo", 6000, 0, []),
            new Product("Hatsu Tea Negro", 6000, 0, []),
            new Product("Hatsu Tea Blanco 1 L", 12000, 0, []),
            new Product("Hatsu Tea Amarillo 1 L", 12000, 0, []),
            new Product("Hatsu Soda Frambuesa y Rosas", 4500, 0, []),
            new Product("Hatsu Soda Sandia y Albahaca", 4500, 0, []),
            new Product("Hatsu Soda Limon y Hierbabuena", 4500, 0, []),
            new Product("Hatsu Soda Uva Blanca y Romero", 4500, 0, []),
            new Product("CocaCola 250 ml", 2500, 0, [], 70),
            new Product("CocaCola 400 ml", 4000, 0, [], 85),
            new Product("CocaCola 600 ml", 5000, 0, [], 80),
            new Product("CocaCola 1 L", 5500, 0, [], 65),
            new Product("CocaCola Vidrio 1 L", 4500, 0, [], 50),
            new Product("CocaCola 1.5 L", 8000, 0, ["Normal","Zero"], 100),
            new Product("CocaCola 3 L", 13500, 0, [], 45),
            new Product("CocaCola de Lata Zero", 4500, 0, [], 30),
            new Product("CocaCola Zero 250 ml", 2500, 0, [], 35),
            new Product("CocaCola Zero 400 ml", 4000, 0, [], 40),
            new Product("Agua 300 ml", 1000, 0, [], 65),
            new Product("Agua 600 ml", 2000, 0, [], 80),
            new Product("Agua 1 Litro", 3000, 0, [], 55),
            new Product("Agua con Gas 600 ml", 2500, 0, [], 30),
            new Product("Agua de Galon 5 L", 10000, 0, [], 35),
            new Product("Agua de Bolsa 5 L", 10000, 0, [], 40),
            new Product("Botellon de Agua", 19000, 0, [], 40),
            new Product("Speed Max", 3000, 0, [], 40),
            new Product("Red Bull", 9500, 0, [], 40),
            new Product("Red Bull sin Azucar", 9500, 0, []),
            new Product("Jugo del Valle 400 ml", 3000, 0, [], 40),
            new Product("Jugo del Valle 1.5 L", 6000, 0, [], 30),
            new Product("Saviloe", 3500, 0, []),
            new Product("H2OH Lima Limon", 7000, 0, []),
            new Product("H2OH Limonata", 7000, 0, []),
            new Product("Tampico 1 L", 6000, 0, []),
            new Product("Flashlyte", 0, 0, []),
            new Product("Gatorlit Mora", 10000, 0, []),
            new Product("Gatorlit FresaKiwi", 10000, 0, []),
            new Product("Quatro 1.5 L", 7500, 0, [], 40),
            new Product("Sprite 1.5 L", 7500, 0, [], 60),
            new Product("Sprite 400 ml", 3500, 0, [], 55),
            new Product("Kola Roman 400 ml", 3500, 0, [], 65),
            new Product("Kola Roman 1.5 L", 7500, 0, [], 70),
            new Product("Kola Roman 3 L", 13000, 0, [], 35),
            new Product("Kola Roman Zero 1.5 L", 7500, 0, [], 35),
            new Product("Agua de Manzana 280 ml", 2000, 0, []),
            new Product("Agua de Manzana 600 ml", 3500, 0, []),
            new Product("Agua de Manzana 1.5 L", 6500, 0, []),
            new Product("Monster", 12500, 0, [], 30),
            new Product("Monster Ultra Paradise", 6000, 0, []),
            new Product("Fury Energy", 0, 0, []),
            new Product("Gaseosa Manzana 400 ml", 3000, 0, [], 60),
            new Product("Gaseosa Manzana 1.25 L", 4500, 0, [], 45),
            new Product("Pepsi 400 ml", 3000, 0, [], 70),
            new Product("Pepsi 1.5 L", 7000, 0, [], 75),
            new Product("Pepsi Zero 1.25 L", 4500, 0, [], 35),
            new Product("Gaseosa Uva 400 ml", 3000, 0, [], 55),
            new Product("Gaseosa Uva 1.25 L", 4500, 0, [], 40),
            new Product("Gaseosa Colombiana 400 ml", 3000, 0, [], 60),
            new Product("Gaseosa Colombiana 1.25 L", 4500, 0, [], 45),
            new Product("Gaseosa Naranja 400 ml", 3000, 0, [], 50),
            new Product("Gaseosa Naranja 1.25 L", 4500, 0, [], 35),
            new Product("Canada Dry 400 ml", 3500, 0, [], 35),
            new Product("Canada Dry 1.5 L", 7500, 0, [], 40),
            new Product("Bretaña 300 ml", 4000, 0, []),
            new Product("Bretaña 1.5 L", 6000, 0, []),
            new Product("Bretaña 2.5 L", 12000, 0, []),
            new Product("Pony Malta 200 ml", 2000, 0, [], 55),
            new Product("Pony Malta 330 ml", 3500, 0, [], 70),
            new Product("Pony Malta 1 L", 5500, 0, [], 50),
            new Product("Pony Malta 2 L", 8500, 0, [], 40),
            new Product("Gatorade Azul", 5000, 0, [], 40),
            new Product("Gatorade Rojo", 5000, 0, [], 40),
            new Product("Jumbo Mani Pequeña", 5500, 0, []),
            new Product("Jumbo Mani Grande", 11000, 0, []),
            new Product("Jet Grande", 4500, 0, [], 25),
            new Product("Jet Pequeña", 1500, 0, [], 40),
            new Product("Jet Burbujas", 1500, 0, []),
            new Product("Snickers", 7500, 0, []),
            new Product("Milky Way", 7500, 0, []),
            new Product("Chocoramo", 3500, 0, [], 55),
            new Product("Corona Pastilla", 1500, 0, []),
            new Product("Corona Pastilla Grande", 10000, 0, []),
            new Product("Gol", 2500, 0, [], 35),
            new Product("Tocineta", 3000, 0, []),
            new Product("Mani con Sal", 3500, 0, [], 35),
            new Product("Mani Mix Nueces", 3500, 0, []),
            new Product("Mani Mix Pasas", 3500, 0, []),
            new Product("Mani Mix Arandanos", 3500, 0, []),
            new Product("Rosquitas", 4800, 0, []),
            new Product("Rosquitas Monteriana", 4800, 0, []),
            new Product("Sub Marino Fresa", 2000, 0, []),
            new Product("Sub Marino Arequipe", 2000, 0, []),
            new Product("Ponque Tajada de Vainilla", 3000, 0, []),
            new Product("Pinguino", 5500, 0, []),
            new Product("Pinguino Cookies & Cream", 5500, 0, []),
            new Product("Cubanitos", 400, 0, []),
            new Product("Leche Semidescremada", 7500, 0, [], 40),
            new Product("Leche Descremada", 9800, 0, [], 30),
            new Product("Leche Entera Caja", 9800, 0, [], 40),
            new Product("Leche Deslactosada Caja", 9800, 0, [], 35),
            new Product("Leche Entera Colanta", 7500, 0, [], 60),
            new Product("Leche Deslactosada Alqueria", 7500, 0, [], 45),
            new Product("Leche Entera Alqueria", 7500, 0, [], 55),
            new Product("Aceitunas Verdes", 7500, 0, []),
            new Product("Alcaparras en Vinagre", 9000, 0, []),
            new Product("Leche de Coco Lata", 14500, 0, []),
            new Product("Atun en Aceite", 9000, 0, []),
            new Product("Atun en Agua", 9000, 0, []),
            new Product("Atun en Aceite de Oliva", 9000, 0, []),
            new Product("Lata Carne", 9500, 0, []),
            new Product("Lata Maiz Tierno Grande", 13000, 0, []),
            new Product("Lata Maiz Tierno Pequeño", 7800, 0, []),
            new Product("Lata Arvejas", 6500, 0, []),
            new Product("Lata Arvejas Sabanera", 6500, 0, []),
            new Product("Lata Frijoles", 11000, 0, []),
            new Product("Lata Piña en Rodajas", 18500, 0, []),
            new Product("Aceite de Oliva Grande", 24000, 0, []),
            new Product("Aceite de Oliva Pequeño", 11000, 0, []),
            new Product("Avena Hojuelas", 4000, 0, []),
            new Product("Harina para Pancakes", 7500, 0, []),
            new Product("Mantequilla Alpina", 12000, 0, []),
            new Product("Mantequilla con Sal Colanta", 12000, 0, []),
            new Product("Mantequilla sin Sal Colanta", 12000, 0, []),
            new Product("Mantequilla Rama", 3500, 0, []),
            new Product("Mantequilla Rama Bote", 10000, 0, []),
            new Product("Mantequilla Gustosita", 3500, 0, []),
            new Product("Palillo de Dientes", 2500, 0, []),
            new Product("Palillo de Chuzo", 10000, 0, []),
            new Product("Queso Parmesano Pequeño", 7500, 0, []),
            new Product("Queso Parmesano Grande", 14500, 0, []),
            new Product("Queso Mozzarella x 15", 17500, 0, []),
            new Product("Queso Sabana x 7", 9000, 0, [], 30),
            new Product("Queso Sabana x 15", 22000, 0, []),
            new Product("Queso Finesse x15", 18500, 0, []),
            new Product("Kumis", 4000, 0, []),
            new Product("Regeneris", 4000, 0, []),
            new Product("Bon Yourt Zucarita", 6000, 0, []),
            new Product("Yogo Yogo Fresa", 2500, 0, []),
            new Product("Yogo Yogo Premio Fresa", 6000, 0, []),
            new Product("Yogo Yogo Litro", 9500, 0, []),
            new Product("Yogurt Fresa", 3000, 0, []),
            new Product("Yogurt Melocoton", 3000, 0, []),
            new Product("Yogurt Finesse Fresa", 4000, 0, []),
            new Product("Yogurt Griego", 6500, 0, []),
            new Product("Yox de Fresa", 3000, 0, []),
            new Product("Boggy de Fresa", 2500, 0, []),
            new Product("Avena Canela", 5000, 0, []),
            new Product("Avena Finesse", 5000, 0, []),
            new Product("Alpinito de Fresa", 2500, 0, []),
            new Product("Alpin de Chocolate", 5000, 0, []),
            new Product("Alpin de Fresa", 5000, 0, []),
            new Product("Arequipe Pequeño", 3000, 0, []),
            new Product("Arequipe Grande", 10000, 0, []),
            new Product("Arepa de Chocolo x 5", 7500, 0, []),
            new Product("Arepa Delgada x 5", 3800, 0, []),
            new Product("Arepa Gruesa x 5", 3800, 0, []),
            new Product("Arepa de Queso", 7500, 0, []),
            new Product("Arepa Extraqueso", 13500, 0, []),
            new Product("Atun en Ensalada", 9000, 0, []),
            new Product("Conserva de Pescado", 22000, 0, []),
            new Product("Salsa China", 6000, 0, []),
            new Product("Salsa de Soya Bary", 4000, 0, []),
            new Product("Salsa de Soya Selecto", 6000, 0, []),
            new Product("Salsa para Carnes Selecto", 4000, 0, []),
            new Product("Salsa de Aji Picante", 9000, 0, []),
            new Product("Salsa Inglesa", 6000, 0, []),
            new Product("Salsa Humo", 6000, 0, []),
            new Product("Salsa para Carnes Constancia", 4000, 0, []),
            new Product("Salsa de Soya Constancia", 4000, 0, []),
            new Product("Vinagreta", 6000, 0, []),
            new Product("Salsa Tartara", 4000, 0, []),
            new Product("Esencia de Vainilla", 5000, 0, []),
            new Product("Gel Ego", 2000, 0, []),
            new Product("Prestobarba Amarilla", 3000, 0, []),
            new Product("Prestobarba Gris", 6500, 0, []),
            new Product("Prestobarba Azul", 4000, 0, []),
            new Product("Prestobarba Rosa", 6500, 0, []),
            new Product("Prestobarba Morada", 6500, 0, []),
            new Product("Rexona", 2500, 0, [], 35),
            new Product("Speed Stick", 2000, 0, [], 30),
            new Product("Balance", 2000, 0, []),
            new Product("Crema para Peinar", 2000, 0, []),
            new Product("Acondicionador", 2000, 0, []),
            new Product("Champu", 2000, 0, [], 30),
            new Product("Head & Shoulders", 2000, 0, []),
            new Product("NutriBela Rojo", 2000, 0, []),
            new Product("NutriBela Dorado", 2000, 0, []),
            new Product("NutriBela Azul", 2000, 0, []),
            new Product("NutriBela Morado", 2000, 0, []),
            new Product("NutriBela Verde", 2000, 0, []),
            new Product("Pañitos Humedos", 6000, 0, []),
            new Product("Clorox", 3000, 0, [], 45),
            new Product("Alcohol", 5000, 0, []),
            new Product("Fabuloso de Sobre Morado", 3500, 0, [], 45),
            new Product("Fabuloso de Sobre Azul", 3500, 0, [], 40),
            new Product("Fabuloso de Sobre Rosado", 3500, 0, [], 40),
            new Product("Fabuloso de 500 ml Morado", 7500, 0, [], 30),
            new Product("Fabuloso de 500 ml Naranja", 7500, 0, []),
            new Product("Fabuloso de 500 ml Rojo", 7500, 0, []),
            new Product("Fabuloso de 1 L", 14500, 0, [], 25),
            new Product("Suavitel Pequeño Morado", 3500, 0, [], 40),
            new Product("Suavitel Pequeño Rojo", 3500, 0, [], 35),
            new Product("Suavitel Pequeño Verde", 3500, 0, [], 35),
            new Product("Suavitel Pequeño Azul", 3500, 0, [], 35),
            new Product("Suavitel Grande Verde", 3500, 0, []),
            new Product("Blancox", 3000, 0, []),
            new Product("Ariel", 7500, 0, []),
            new Product("Fabuloso Grande", 14500, 0, []),
            new Product("Dersa", 7000, 0, []),
            new Product("3D Pequeño", 3000, 0, []),
            new Product("3D Grande", 22000, 0, []),
            new Product("Fab en Polvo Pequeño", 7500, 0, [], 45),
            new Product("Fab en Polvo Grande", 13500, 0, [], 25),
            new Product("Fab Liquido Grande", 19000, 0, []),
            new Product("Fab Liquido Pequeño", 7500, 0, [], 35),
            new Product("Jabon Rey", 4000, 0, [], 50),
            new Product("Jabon Unico", 4000, 0, [], 40),
            new Product("Jabon Puro", 3500, 0, [], 45),
            new Product("Jabon Supremo", 3500, 0, [], 35),
            new Product("Fab en Barra", 3500, 0, [], 35),
            new Product("Axion Pote Pequeño", 4500, 0, [], 45),
            new Product("Axion Pote Grande", 9000, 0, [], 25),
            new Product("Axion Liquido Pequeño", 4500, 0, []),
            new Product("Axion Liquido Grande", 8500, 0, []),
            new Product("Pañal Etapa 3", 2500, 0, []),
            new Product("Pañales Etapa 4", 2500, 0, []),
            new Product("Pañales Etapa 5", 2500, 0, []),
            new Product("Pañales Tena M", 9500, 0, []),
            new Product("Pañales Tena L", 9500, 0, []),
            new Product("Colgate Grande", 6500, 0, [], 25),
            new Product("Colgate Pequeño", 3500, 0, [], 40),
            new Product("Algodon", 5000, 0, []),
            new Product("Bombillo", 8500, 0, []),
            new Product("Jabon Coco en Barra", 6500, 0, []),
            new Product("Vanish", 4000, 0, []),
            new Product("Esponjilla", 2500, 0, []),
            new Product("Brillo Fino", 2500, 0, []),
            new Product("Esponja", 2000, 0, []),
            new Product("Cepillo de Lavar", 5000, 0, []),
            new Product("Cepillo de Dientes", 3500, 0, []),
            new Product("Varsol", 8500, 0, []),
            new Product("Diablo Rojo", 10000, 0, []),
            new Product("Creolina", 10000, 0, []),
            new Product("Espiral", 10000, 0, []),
            new Product("Comida de Perro Rojo", 6500, 0, []),
            new Product("Comida de Perro Naranja", 6500, 0, []),
            new Product("Jabon johnsons", 4500, 0, []),
            new Product("Jabon Protex", 4500, 0, []),
            new Product("Bolsa de Basura Pequeña", 500, 0, [], 30),
            new Product("Bolsa de Basura Grande", 1000, 0, []),
            new Product("Bolsa de Basura x 10 Pequeña", 5000, 0, []),
            new Product("Bolsa de Basura x 10 Grande", 10000, 0, []),
            new Product("Toma de Muestra", 1000, 0, []),
            new Product("Papel de Aluminio", 7500, 0, []),
            new Product("Papel Transparente", 7500, 0, []),
            new Product("Quesito", 9000, 0, []),
            new Product("Queso Crema", 8500, 0, [], 20),
            new Product("Cremosino", 8500, 0, []),
            new Product("Panelita", 3000, 0, []),
            new Product("Aguardiente", 54000, 0, [], 50),
            new Product("Ron Medellin Pequeño", 35000, 0, [], 35),
            new Product("Ron Medellin Grande", 70000, 0, []),
            new Product("Ron Vieji de Caldas", 35000, 0, []),
            new Product("Aguardiente en Caja 1.05 L", 75000, 0, []),
            new Product("Bacardi Mojito", 57000, 0, []),
            new Product("Bacardi Añejo", 57000, 0, []),
            new Product("Viña Peña", 50000, 0, []),
            new Product("The GlenLivet", 190000, 0, []),
            new Product("Olas del Sur", 30000, 0, []),
            new Product("Miel de Tarro", 14000, 0, []),
            new Product("Miel de Sobre", 9000, 0, []),
            new Product("Bon Bon Bum", 800, 0, [], 55),
            new Product("Mist", 200, 0, [], 40),
            new Product("Menta", 200, 0, [], 40),
            new Product("Coffee Delight", 200, 0, []),
            new Product("Quipitos", 800, 0, []),
            new Product("Caramelo", 300, 0, []),
            new Product("MyM", 6500, 0, []),
            new Product("Trident Pequeño", 300, 0, []),
            new Product("Trident Grande", 2500, 0, []),
            new Product("Trululu", 300, 0, []),
            new Product("Halls", 2500, 0, []),
            new Product("Bianchi", 300, 0, []),
            new Product("Oka Loka", 4000, 0, []),
            new Product("Supercoco", 300, 0, []),
            new Product("Snow Mint", 200, 0, []),
            new Product("Roller Fizz", 2500, 0, []),
            new Product("Mini Bum", 200, 0, []),
            new Product("Tostaos", 5000, 0, []),
            new Product("Tostaos Integral", 1500, 0, []),
            new Product("Listerine", 11000, 0, []),
            new Product("Gota Magica", 2000, 0, []),
            new Product("Yodora", 4800, 0, []),
            new Product("Curita", 300, 0, []),
            new Product("Lapicero", 2000, 0, []),
            new Product("Tapaboca", 1000, 0, []),
            new Product("Jeringa", 1000, 0, []),
            new Product("Quitaesmalte", 7500, 0, []),
            new Product("Pegante", 0, 0, []),
            new Product("Caja de ganchitos", 5000, 0, []),
            new Product("Ganchos", 7500, 0, []),
            new Product("Boxer", 8000, 0, []),
            new Product("Betum Cafe", 3500, 0, []),
            new Product("Betum Negro", 4000, 0, []),
            new Product("Cinta adhesiva", 9000, 0, []),
            new Product("Aceite es 3 mas", 7000, 0, []),
            new Product("Hilo", 1000, 0, []),
            new Product("Aguja", 1000, 0, []),
            new Product("Encendedor", 2000, 0, [], 40),
            new Product("Encendedor Pistolita", 7000, 0, []),
            new Product("Vela", 1500, 0, [], 30),
            new Product("Vela Paquete", 13000, 0, []),
            new Product("Platos x 26", 11500, 0, []),
            new Product("Platos x 23", 10000, 0, []),
            new Product("Plato Sancochero", 10000, 0, []),
            new Product("Plato Pudinero", 4500, 0, []),
            new Product("Desechables J1", 1000, 0, []),
            new Product("Desechables J2", 1000, 0, []),
            new Product("Desechables J3", 1000, 0, []),
            new Product("Vasito de Cafe Pequeño", 4500, 0, []),
            new Product("Vasito de Cafe Grande", 7500, 0, []),
            new Product("Desmenusado de Gallina", 800, 0, []),
            new Product("Maggi", 700, 0, []),
            new Product("Don Sabor", 200, 0, []),
            new Product("Color", 105000, 0, []),
            new Product("Color Grande", 2500, 0, []),
            new Product("Pimienta", 1000, 0, []),
            new Product("Don Gustico", 200, 0, []),
            new Product("Ricostilla", 700, 0, []),
            new Product("Rico", 700, 0, []),
            new Product("Tomillo", 5000, 0, []),
            new Product("Finas Hierbas", 6000, 0, []),
            new Product("Comino", 4500, 0, []),
            new Product("Guasca", 4500, 0, []),
            new Product("Oregano", 4500, 0, []),
            new Product("Canela Molida", 1000, 0, []),
            new Product("Canela", 6500, 0, []),
            new Product("Paprika", 6500, 0, []),
            new Product("Curcuma", 6500, 0, []),
            new Product("Albahaca", 6500, 0, []),
            new Product("Ajo en Polvo", 4500, 0, []),
            new Product("Laurel", 6500, 0, []),
            new Product("Bicarbonato en bolsa", 2000, 0, []),
            new Product("Bicarbonato", 8000, 0, []),
            new Product("Uvas pasas", 25000, 0, []),
            new Product("Pimienta de olor", 1000, 0, []),
            new Product("Anis", 1000, 0, []),
            new Product("Nuez Moscada", 1000, 0, []),
            new Product("Anis Estrellado", 1000, 0, []),
            new Product("Manzanilla", 500, 0, []),
            new Product("Manzanilla Paquete", 10000, 0, []),
            new Product("Manzanilla Miel", 500, 0, []),
            new Product("Aromatica Cidron", 10000, 0, []),
            new Product("Aromatica Paquete Cidron", 10000, 0, []),
            new Product("Aromatica Toronjil", 10000, 0, []),
            new Product("Aromatica Paquete Toronjil", 10000, 0, []),
            new Product("Aromatica Albahaca", 10000, 0, []),
            new Product("Aromatica Paquete Albahaca", 10000, 0, []),
            new Product("Aromatica Yerbabuena", 10000, 0, []),
            new Product("Aromatica Paquete Yerbabuena", 10000, 0, []),
            new Product("Dog Chow Naranja", 6500, 0, []),
            new Product("Dog Chow Rojo", 6500, 0, []),
            new Product("Comida para Gato", 9500, 0, []),
            new Product("Raid", 14500, 0, []),
            new Product("Raid Max", 14500, 0, []),
            new Product("Limpia Vidrio", 9000, 0, []),
            new Product("Toalla Higienica Buenas Noches", 1500, 0, []),
            new Product("Nosotras Buenas Noches x 4", 6500, 0, [], 30),
            new Product("Nosotras Buenas Noches x 10", 14500, 0, []),
            new Product("Toalla Higienica Natura con Alas", 800, 0, []),
            new Product("Nosotras Natura con Alas", 800, 0, [], 35),
            new Product("Nosotras Natura sin Alas", 800, 0, []),
            new Product("Nosotras Invisible", 8500, 0, []),
            new Product("Nosotras diarios", 300, 0, []),
            new Product("Tampones", 2500, 0, []),
            new Product("Tampones sin Aplicador", 2500, 0, []),
            new Product("Popetas de Caramelo", 3000, 0, []),
            new Product("Popetas de Queso", 3000, 0, []),
            new Product("Popetas de Chocolate", 3000, 0, []),
            new Product("Torta de Zanahoria", 3000, 0, []),
            new Product("Dolex", 1500, 0, [], 55),
            new Product("Dolex Gripa", 2500, 0, []),
            new Product("Dolex Forte", 2500, 0, []),
            new Product("Acetaminofen", 300, 0, [], 40),
            new Product("Advil Max", 3000, 0, [], 35),
            new Product("Ibuprofeno", 500, 0, [], 35),
            new Product("Ibuflash", 3500, 0, []),
            new Product("Sevedol", 2500, 0, []),
            new Product("Aspirina", 1000, 0, [], 30),
            new Product("Buscapina", 2500, 0, []),
            new Product("Noxpirin", 3000, 0, []),
            new Product("Pax Dia", 4500, 0, []),
            new Product("Pax Noche", 4500, 0, []),
            new Product("Noraver", 3500, 0, []),
            new Product("Vick Vaporub", 7000, 0, []),
            new Product("Sal de Frutas Lua", 4000, 0, [], 30),
            new Product("Alka-Seltzer", 1500, 0, [], 30),
            new Product("Loperamida", 2500, 0, []),
            new Product("Loratadina", 1000, 0, []),
            new Product("X ray dol", 2500, 0, []),
            new Product("Ampicilina", 1000, 0, []),
            new Product("Domeboro", 2500, 0, []),
            new Product("Naproxeno", 800, 0, []),
            new Product("Diclofenaco", 2500, 0, []),
            new Product("Gaviscon", 5000, 0, []),
            new Product("Lomotil", 3500, 0, []),
            new Product("Bonfiest", 5000, 0, []),
            new Product("Apronax", 3000, 0, []),
            new Product("Vitamina C", 1000, 0, []),
            new Product("Carne", 0, 2, [], 70),
            new Product("Carne Molida", 0, 2, [], 60),
            new Product("Pechuga de Pollo", 0, 2, [], 65),
            new Product("Muslo Contramuslo", 0, 2, [], 55),
            new Product("Abarrotes", 0, 2, [], 50),
            new Product("Saldo a la fecha", 0, 2, [], 30),
            new Product("Factura", 0, 2, [], 30),
            new Product("Drogas", 0, 2, [], 30),
            new Product("gaseo", 6500, 0, []),
            new Product("Gaseosa Manzana 2 L", 8500, 0, [], 30),
            new Product("Berenjena (Kilo)", 7000, 0, []),
            new Product("Congelado de Empanadas de Pollo", 18000, 0, []),
            new Product("Congelado de Empanadas de Hawaiana", 18000, 0, []),
            new Product("Cerdo", 15000, 2, []),
            new Product("Lata Salchicha", 7800, 0, []),
            new Product("Bimbo Casero", 8500, 0, []),
            new Product("Aceite Gourmet", 24000, 0, []),
            new Product("Spaghetti", 6000, 0, []),
            new Product("Agua 6 L", 6500, 0, []),
            new Product("Sasonador", 1000, 0, []),
            new Product("mostaza", 500, 0, []),
            new Product("Limpido", 2000, 0, []),
            new Product("pony", 2000, 0, []),
            new Product("Pernil de Pollo", 24800, 0, []),
            new Product("Soflan", 6500, 0, []),
            new Product("Salchicha Ranchera", 8000, 0, []),
            new Product("Clorox Bolsa", 2000, 0, []),
            new Product("Desifectante", 7500, 0, []),
            new Product("Ambientador", 17000, 0, []),
            new Product("Galleta", 6000, 0, []),
            new Product("Hielo", 6500, 0, []),
            new Product("Congelado de deditos", 20000, 0, []),
            new Product("Pepsi", 8500, 0, [], 40),
            new Product("gaseosa", 3000, 0, []),
            new Product("chicle", 2500, 0, []),
            new Product("Congelado Papa Francesa", 14000, 0, []),
            new Product("Aceite", 7000, 0, [], 50),
            new Product("Gaseosa Quatro", 3000, 0, [], 40),
            new Product("abarra", 105000, 0, []),
            new Product("Arepa", 40000, 0, []),
            new Product("Carro", 15000, 0, []),
            new Product("Helado casero de Mora", 4500, 0, [])
        ];
        if(!DataSaver.hasProductsData()){
            this.products = [...defaultProducts];
            DataSaver.saveProductsData(this.products);
        }else{
            this.products = DataSaver.getProductsData();

            this.mappedProducts = {};
            this.products.forEach(product => this.mappedProducts[product.name] = product);

            defaultProducts.forEach(defProduct =>{
                if(defProduct.name in this.mappedProducts){
                    this.mappedProducts[defProduct.name].type = defProduct.type;
                    this.mappedProducts[defProduct.name].priority = defProduct.priority;
                }
            });
            
        }
        
        
        this.products = General.mergeSortByNameLength(this.products);

        this.updateNames();
    }
    updateNames(){
        this.names = new Set([]);
        this.products.forEach(product => this.names.add(product.name.toLowerCase()));
    }
    containsName(name){
        if(this.names.size != this.products.length)
            this.updateNames();
        return this.names.has(name.toLowerCase());
    }
    #phoneticCache = new WeakMap();

    searchProduct(name /*string*/){
        let result = [];
        const found = new Set();
        this.products.forEach(product=>{
            if((product.name.toLowerCase().startsWith(name.toLowerCase())) || product.searchWord(name)/* || product.searchOption(name)*/)
            {
                result.push(product);
                found.add(product);
            }
        });
        const similar = this.searchSimilar(name, found);
        if(found.size == 0 && similar.length == 0)
            return this.searchAbbreviation(name);
        return [...this.sortByPriority(result), ...similar];
    }

    plainKey(text /*string*/){
        return text.toLowerCase()
            .normalize('NFD').replace(/\p{M}/gu, '')
            .replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    }

    phoneticKey(text /*string*/){
        return text.toLowerCase()
            .normalize('NFD').replace(/\p{M}/gu, '')
            .replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
            .replace(/ph/g, 'f').replace(/gh/g, 'g').replace(/sh|ch/g, 'C')
            .replace(/ll/g, 'y').replace(/qu/g, 'k')
            .replace(/([a-zC])\1+/g, '$1')
            .replace(/gu(?=[ei])/g, 'g').replace(/[gj]/g, 'j')
            .replace(/c(?=[ei])/g, 's').replace(/[zs]/g, 's').replace(/[cq]/g, 'k')
            .replace(/v/g, 'b').replace(/w/g, 'u').replace(/h/g, '')
            .replace(/y\b/g, 'i')
            .replace(/\bs(?=[^aeiou\s0-9])/g, 'es');
    }

    phoneticKeysOf(product /*Product*/){
        let cached = this.#phoneticCache.get(product);
        if(!cached || cached.name !== product.name){
            const full = this.phoneticKey(product.name);
            cached = {name: product.name, full: full, words: full.split(' '), plain: this.plainKey(product.name).split(' ')};
            this.#phoneticCache.set(product, cached);
        }
        return cached;
    }

    //Edit distance (with swapped letters) between the query and the beginning of the target
    prefixDistance(query, target, limit){
        const maxLength = Math.min(target.length, query.length + limit);
        let beforePrevious = null;
        let previous = Array.from({length: maxLength + 1}, (_, j)=> j);
        for(let i = 1; i <= query.length; i++){
            const current = [i];
            for(let j = 1; j <= maxLength; j++){
                const cost = query[i - 1] === target[j - 1] ? 0 : 1;
                current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
                if(i > 1 && j > 1 && query[i - 1] === target[j - 2] && query[i - 2] === target[j - 1])
                    current[j] = Math.min(current[j], beforePrevious[j - 2] + 1);
            }
            beforePrevious = previous;
            previous = current;
        }
        return Math.min(...previous);
    }

    searchSimilar(text /*string*/, found /*Set<Product>*/){
        const queryKey = this.phoneticKey(text);
        const length = queryKey.replace(/ /g, '').length;
        if(length < 3)
            return [];

        const limit = length <= 4 ? 0 : (length <= 7 ? 1 : 2);
        const maxDistance = found.size > 0 ? 0 : limit;
        const groups = Array.from({length: 6}, ()=> []);
        this.products.forEach(product=>{
            if(found.has(product))
                return;
            const keys = this.phoneticKeysOf(product);
            const targets = queryKey.includes(' ') ? [keys.full] : keys.words;
            let bestGroup = groups.length;
            for(const target of targets){
                if(target[0] !== queryKey[0])
                    continue;
                const distance = this.prefixDistance(queryKey, target, limit);
                if(distance <= maxDistance)
                    bestGroup = Math.min(bestGroup, distance * 2 + (target.length <= queryKey.length + distance ? 0 : 1));
            }
            if(bestGroup < groups.length)
                groups[bestGroup].push(product);
        });
        return groups.flatMap(group => this.sortByPriority(group));
    }

    //Letters of the query appear in order inside the word ("elt" in "electrolit"). Returns the letters skipped, or -1
    skippedLetters(query, word){
        if(query[0] !== word[0])
            return -1;
        let position = 0;
        for(const letter of query){
            position = word.indexOf(letter, position);
            if(position === -1)
                return -1;
            position++;
        }
        return position - query.length;
    }

    searchAbbreviation(text /*string*/){
        const query = this.plainKey(text).replace(/ /g, '');
        if(query.length < 3)
            return [];

        const groups = [];
        this.products.forEach(product=>{
            let best = -1;
            for(const word of this.phoneticKeysOf(product).plain){
                const skipped = this.skippedLetters(query, word);
                if(skipped !== -1 && (best === -1 || skipped < best))
                    best = skipped;
            }
            if(best !== -1)
                (groups[best] ??= []).push(product);
        });
        return groups.filter(Boolean).flatMap(group => this.sortByPriority(group));
    }

    sortByPriority(products){
        const items = [...products];
        const buffer = new Array(items.length);
        const sortRange = (start, end)=>{
            if(end - start < 2)
                return;
            const middle = (start + end) >> 1;
            sortRange(start, middle);
            sortRange(middle, end);
            let left = start, right = middle, index = start;
            while(left < middle && right < end)
                buffer[index++] = items[left].priority >= items[right].priority ? items[left++] : items[right++];
            while(left < middle)
                buffer[index++] = items[left++];
            while(right < end)
                buffer[index++] = items[right++];
            for(let i = start; i < end; i++)
                items[i] = buffer[i];
        };
        sortRange(0, items.length);
        return items;
    }
}
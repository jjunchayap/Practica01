interface IInventario { //Creando los campos de la interfaz
    codigo: number;
    nombreProducto: string;
    categoria: string;
    precio: number;
    stock: number;

} 

type CategoriaValida = 'Smartphones' | 'Laptops' |'Tables' | 'Accessorios' | 'Gaming';
class GestorInventarios {
    private inventarios: IInventario[] = [];
    public registrarProducto(codigo: number, nombreProducto: string, categoria: CategoriaValida,
                             precio: number, stock: number): string {
        if (precio <= 0) {
            return 'El precio debe ser un número positivo.';
        }
        if (stock < 0) {
            return 'El stock no puede ser un número negativo.';
        }
        const productoExistente = this.inventarios.find(producto => producto.codigo === codigo);
        if (productoExistente) {
            return `El producto con código ${codigo} ya está registrado.`;
        }
    const nuevoProducto: IInventario = {
        codigo,
        nombreProducto,
        categoria,
        precio,
        stock
    };
    
    this.inventarios.push(nuevoProducto);
    return `Producto ${nombreProducto} registrado exitosamente.`;

    }

    public calcularDescuentoSmartphones(precio: number): number {
        const porcentajeDescuento = 0.05; // 5% de descuento
        const descuento = precio * porcentajeDescuento;
        const precioConDescuento = precio - descuento;
        return precioConDescuento;
    }   

    public calcularDescuentoLaptops(precio: number): number {
        const porcentajeDescuento = 0.10; // 10% de descuento       
        const descuento = precio * porcentajeDescuento;
        const precioConDescuento = precio - descuento;
        return precioConDescuento;
    }   

    public calcularDescuentoTables(precio: number): number {
        const porcentajeDescuento = 0.07; // 7% de descuento
        const descuento = precio * porcentajeDescuento;
        const precioConDescuento = precio - descuento;
        return precioConDescuento;
    }   

    public calcularDescuentoAccessorios(precio: number): number {
        const porcentajeDescuento = 0.15; // 15% de descuento
        const descuento = precio * porcentajeDescuento;
        const precioConDescuento = precio - descuento;
        return precioConDescuento;
    }   

    public calcularDescuentoGaming(precio: number): number {
        const porcentajeDescuento = 0.08; // 8% de descuento
        const descuento = precio * porcentajeDescuento;
        const precioConDescuento = precio - descuento;
        return precioConDescuento;
    }   

    public verificarStock(codigo: number): string {
        const producto = this.inventarios.find(prod => prod.codigo === codigo); 
        if (!producto) {
            return `Producto con código ${codigo} no encontrado.`;
        }   
        return `El stock actual del producto ${producto.nombreProducto} (código: ${codigo}) es de ${producto.stock} unidades.`;
    }

    public mostrarResumenProducto(codigo: number): string {
        const producto = this.inventarios.find(prod => prod.codigo === codigo); 
        if (!producto) {
            return `Producto con código ${codigo} no encontrado.`;
        }  
        let precioConDescuento: number;
        switch (producto.categoria) {
            case 'Smartphones':
                precioConDescuento = this.calcularDescuentoSmartphones(producto.precio);
                break;
            case 'Laptops':
                precioConDescuento = this.calcularDescuentoLaptops(producto.precio);
                break;
            case 'Tables':
                precioConDescuento = this.calcularDescuentoTables(producto.precio);
                break;
            case 'Accessorios':
                precioConDescuento = this.calcularDescuentoAccessorios(producto.precio);
                break;
            case 'Gaming':
                precioConDescuento = this.calcularDescuentoGaming(producto.precio);
                break;
            default:
                precioConDescuento = producto.precio; // Sin descuento si la categoría no coincide
        }
        return `================Resumen del Producto====================:
        Nombre del Producto: ${producto.nombreProducto}
        Categoría: ${producto.categoria}
        Precio Original: $${producto.precio.toFixed(2)}
        Precio con Descuento: $${precioConDescuento.toFixed(2)}
        Stock Disponible: ${producto.stock} unidades
        ========================================================
        `;
    }

    public generarReporteInventario(): string {
        if (this.inventarios.length === 0) {
            return 'No hay productos registrados en el inventario.';
        }   
        let reporte = '-----------------------Reporte de Inventario-----------------------\n';
        this.inventarios.forEach((producto, indice) => {
            let precioConDescuento: number; 
            switch (producto.categoria) {
                case 'Smartphones':
                    precioConDescuento = this.calcularDescuentoSmartphones(producto.precio);    
                    break;
                case 'Laptops':
                    precioConDescuento = this.calcularDescuentoLaptops(producto.precio);    
                    break;
                case 'Tables':
                    precioConDescuento = this.calcularDescuentoTables(producto.precio);    
                    break;
                case 'Accessorios':
                    precioConDescuento = this.calcularDescuentoAccessorios(producto.precio);    
                    break;
                case 'Gaming':
                    precioConDescuento = this.calcularDescuentoGaming(producto.precio);    
                    break;
                default:
                    precioConDescuento = producto.precio; // Sin descuento si la categoría no coincide
            }
            reporte += `${indice + 1}. Código: ${producto.codigo}, Nombre: ${producto.nombreProducto}, Categoría: ${producto.categoria}, Precio Original: $${producto.precio.toFixed(2)}, Precio con Descuento: $${precioConDescuento.toFixed(2)}, Stock: ${producto.stock} unidades\n`;
        });
        reporte += '-------------------------------------------------------------------';
        return reporte;
    }

    public actualizarStock(codigo: number, nuevoStock: number): string {
        const producto = this.inventarios.find(prod => prod.codigo === codigo);
        if (!producto) {
            return `Producto con código ${codigo} no encontrado.`;
        }
        if (nuevoStock < 0) {
            return 'El stock no puede ser un número negativo.';
        }   
        producto.stock = nuevoStock;
        return `Stock del producto ${producto.nombreProducto} actualizado a ${nuevoStock} unidades.`;
    }

    
}

console.log('----------------Gestión de Inventarios------------')
const gestorInventarios = new GestorInventarios();
// Registro de productos
console.log("------------------Mostrar Registros Productos------------------");
console.log(gestorInventarios.registrarProducto(101, 'iPhone 13', 'Smartphones', 999.99, 50));
console.log(gestorInventarios.registrarProducto(102, 'MacBook Pro', 'Laptops', 1999.99, 30));
console.log(gestorInventarios.registrarProducto(103, 'iPad Air', 'Tables', 599.99, 20));
console.log(gestorInventarios.registrarProducto(104, 'AirPods Pro', 'Accessorios', 249.99, 100));
console.log(gestorInventarios.registrarProducto(105, 'PlayStation 5', 'Gaming', 499.99, 15));

// Mostrar resumen de un producto
console.log("------------------Mostrar Resumen Producto------------------");
console.log(gestorInventarios.mostrarResumenProducto(101)); 

// Verificar stock
console.log("------------------Verificar Stock------------------");
console.log(gestorInventarios.verificarStock(102));

// Generar reporte de inventario
console.log("-----------Generar reporte de inventario------------");
console.log(gestorInventarios.generarReporteInventario());

// Actualizar stock
console.log("-----------Actualizar stock------------");
console.log(gestorInventarios.actualizarStock(103, 25));
console.log(gestorInventarios.verificarStock(103));
console.log(gestorInventarios.actualizarStock(106, 10)); // Producto no existente
console.log(gestorInventarios.actualizarStock(104, -5)); // Stock negativo  

// Intento de registrar un producto con código existente
console.log("-------Intento de registrar un producto con código existente----------");
console.log(gestorInventarios.registrarProducto(101, 'Samsung Galaxy S21', 'Smartphones', 799.99, 40));

// Intento de registrar un producto con precio negativo
console.log("-----------Intento de registrar un producto con precio negativo------------");
console.log(gestorInventarios.registrarProducto(106, 'Dell XPS 13', 'Laptops', -1200, 25));

// Intento de registrar un producto con stock negativo
console.log("-----------Intento de registrar un producto con stock negativo------------");
console.log(gestorInventarios.registrarProducto(107, 'Google Pixel 6', 'Smartphones', 699.99, -10));
console.log('---------------------------------------------------')      

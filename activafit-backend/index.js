const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors()); 
app.use(express.json()); 

const db = mysql.createConnection({
  host: 'localhost',      
  user: 'root',           
  password: '', 
  database: 'activafitpro'   
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('¡Conectado a la base de datos MySQL!');
});

// CLASE RUTA

app.get('/api/clases', (req, res) => {
  const query = 'SELECT * FROM clase'; 
  
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo las clases');
    } else {
      res.json(results);
    }
  });
});


// SOCIO RUTA

app.get('/api/socios', (req, res) => {
  db.query('SELECT * FROM socio', (err, results) => {
    if (err) res.status(500).send('Error obteniendo socios');
    else res.json(results);
  });
});


//CREAR UN NUEVO SOCIO CONOCIDO COMO POST

app.post('/api/socios', (req, res) => {
  // Extraemos los datos que nos enviará React
  const { DNI, Nombres, Apellidos, Telefono } = req.body;
  
  const query = 'INSERT INTO socio (DNI, Nombres, Apellidos, Telefono) VALUES (?, ?, ?, ?)';
  
  db.query(query, [DNI, Nombres, Apellidos, Telefono], (err, result) => {
    if (err) {
      console.error("Error al insertar socio:", err);
      res.status(500).send('Error al registrar el socio');
    } else {
      res.status(201).send('Socio registrado con éxito');
    }
  });
});


// RUTA PARA ACTUALIZAR UN SOCIO (PUT)

app.put('/api/socios/:id', (req, res) => {
  const { id } = req.params;
  const { DNI, Nombres, Apellidos, Telefono } = req.body;
  
  console.log(`Intentando actualizar socio ID: ${id}`); // Nos avisa en la terminal
  
  const query = 'UPDATE socio SET DNI = ?, Nombres = ?, Apellidos = ?, Telefono = ? WHERE ID_Socio = ?';
  db.query(query, [DNI, Nombres, Apellidos, Telefono, id], (err, result) => {
    if (err) {
      console.error('❌ Error actualizando socio:', err);
      res.status(500).send('Error actualizando socio');
    } else {
      console.log('✅ Socio actualizado con éxito');
      res.send('Socio actualizado');
    }
  });
});


// RUTA PARA ELIMINAR UN SOCIO Y TODAS SUS DEPENDENCIAS EN CASCADA

app.delete('/api/socios/:id', (req, res) => {
  const { id } = req.params;
  
  console.log(`Intentando eliminar socio ID: ${id} y todas sus dependencias...`);

  // 1. Borrar de la tabla 'consulta'
  db.query('DELETE FROM consulta WHERE ID_Socio = ?', [id], (err1) => {
    if (err1) {
      console.error('Error borrando consultas:', err1);
      return res.status(500).send('Error al eliminar consultas');
    }

    // 2. Primero necesitamos los IDs de las membresías de este socio para borrar sus pagos
    db.query('SELECT ID_Membresia FROM membresia WHERE ID_Socio = ?', [id], (err2, membresias) => {
      if (err2) {
        console.error('Error buscando membresias:', err2);
        return res.status(500).send('Error al buscar membresías');
      }

      // Extraemos los IDs de las membresías (si tiene)
      const idsMembresias = membresias.map(m => m.ID_Membresia);

      // Función auxiliar para continuar el proceso de borrado
      const borrarResto = () => {
        // 4. Borrar las membresías del socio
        db.query('DELETE FROM membresia WHERE ID_Socio = ?', [id], (err4) => {
          if (err4) {
            console.error('Error borrando membresias:', err4);
            return res.status(500).send('Error al eliminar membresías');
          }

          // 5. Finalmente, borrar al socio
          db.query('DELETE FROM socio WHERE ID_Socio = ?', [id], (err5) => {
            if (err5) {
              console.error('Error eliminando socio:', err5);
              res.status(500).send('Error eliminando socio');
            } else {
              console.log('✅ Socio y toda su información relacionada eliminados con éxito');
              res.send('Socio eliminado correctamente');
            }
          });
        });
      };

      // 3. Si el socio tiene membresías, borramos los pagos asociados a ellas primero
      if (idsMembresias.length > 0) {
        db.query('DELETE FROM pago WHERE ID_Membresia IN (?)', [idsMembresias], (err3) => {
          if (err3) {
            console.error('Error borrando pagos:', err3);
            return res.status(500).send('Error al eliminar pagos');
          }
          borrarResto();
        });
      } else {
        // Si no tenía membresías, pasamos directo a borrar al socio
        borrarResto();
      }

    });
  });
});

// ENTRENADORES RUTA

app.get('/api/entrenadores', (req, res) => {
  db.query('SELECT * FROM entrenador', (err, results) => {
    if (err) res.status(500).send('Error obteniendo entrenadores');
    else res.json(results);
  });
});

// MEMBRESIAS RUTA

app.get('/api/membresias', (req, res) => {
  db.query('SELECT * FROM membresia', (err, results) => {
    if (err) res.status(500).send('Error obteniendo membresias');
    else res.json(results);
  });
});

// CONSULTOR RUTA 

app.get('/api/consultas', (req, res) => {
  db.query('SELECT * FROM consulta', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo consultas');
    } else {
      res.json(results);
    }
  });
});

// HORARIOS RUTA

app.get('/api/horarios', (req, res) => {
  db.query('SELECT * FROM horario', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo horarios');
    } else {
      res.json(results);
    }
  });
});

// INSCRIPCIONES RUTA

app.get('/api/inscripciones', (req, res) => {
  db.query('SELECT * FROM inscripcion', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo inscripciones');
    } else {
      res.json(results);
    }
  });
});

// METODOS DE PAGO RUTA

app.get('/api/metodospago', (req, res) => {
  db.query('SELECT * FROM metodopago', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo métodos de pago');
    } else {
      res.json(results);
    }
  });
});

// PAGOS RUTA

app.get('/api/pagos', (req, res) => {
  db.query('SELECT * FROM pago', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo pagos');
    } else {
      res.json(results);
    }
  });
});

// TIPOS DE MEMBRESIAS RUTA

app.get('/api/tipomembresias', (req, res) => {
  db.query('SELECT * FROM tipomembresia', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send('Error obteniendo tipos de membresía');
    } else {
      res.json(results);
    }
  });
});

const PORT = 3001; 
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
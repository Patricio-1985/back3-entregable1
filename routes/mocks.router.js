import { Router } from 'express';
import User from '../models/user.js';
import Pet from '../models/pet.js';
import { generateMockUsers } from '../utils/mockingUsers.js';

const router = Router();

// Endpoint /mockingpets (genera mascotas falsas)
router.get('/mockingpets', (req, res) => {
  const pets = [];
  for (let i = 0; i < 100; i++) {
    pets.push({
      name: `Pet ${i}`,
      type: ['dog', 'cat', 'bird'][Math.floor(Math.random() * 3)]
    });
  }
  res.json({ status: 'success', payload: pets });
});


// Endpoint /mockingusers (genera 50 usuarios con formato MongoDB)
router.get('/mockingusers', (req, res) => {
  const users = generateMockUsers(50);
  res.json({ status: 'success', payload: users });
});

// Endpoint POST /generateData (inserta usuarios y mascotas en la DB)
router.post('/generateData', async (req, res) => {
  const { users, pets } = req.body;

  try {
    if (users) {
      const mockUsers = generateMockUsers(users);
      await User.insertMany(mockUsers);
    }

    if (pets) {
      const mockPets = [];
      for (let i = 0; i < pets; i++) {
        mockPets.push({
          name: `Pet ${Math.floor(Math.random() * 1000)}`,
          type: ['dog', 'cat', 'bird'][Math.floor(Math.random() * 3)]
        });
      }
      await Pet.insertMany(mockPets);
    }

    res.json({ status: 'success', msg: 'Datos generados e insertados correctamente' });
  } catch (error) {
    res.status(500).json({ status: 'error', msg: 'Error al insertar datos', error: error.message });
  }
});

export default router;
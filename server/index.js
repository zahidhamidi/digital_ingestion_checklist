import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'db.json');

const app = express();
app.use(cors());
app.use(express.json());

const readEntries = async () => {
  try {
    const raw = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(dbPath, '[]', 'utf8');
      return [];
    }
    throw error;
  }
};

const writeEntries = async (entries) => {
  await fs.writeFile(dbPath, JSON.stringify(entries, null, 2), 'utf8');
};

app.get('/api/entries', async (req, res) => {
  try {
    const entries = await readEntries();
    const search = (req.query.search || '').toLowerCase();
    const filtered = search
      ? entries.filter((entry) => {
          const haystack = `${entry.assessmentName || ''} ${entry.projectName || ''} ${entry.pic || ''} ${entry.country || ''} ${entry.geounit || ''}`.toLowerCase();
          return haystack.includes(search);
        })
      : entries;
    res.json(filtered.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)));
  } catch (error) {
    res.status(500).json({ error: 'Failed to load entries' });
  }
});

app.post('/api/entries', async (req, res) => {
  try {
    const entries = await readEntries();
    const entry = {
      id: `${Date.now()}`,
      ...req.body,
      updateHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    entries.unshift(entry);
    await writeEntries(entries);
    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save entry' });
  }
});

app.put('/api/entries/:id', async (req, res) => {
  try {
    const entries = await readEntries();
    const index = entries.findIndex((entry) => entry.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    const original = entries[index];
    const updatedAt = new Date().toISOString();
    const changedFields = Object.keys(req.body).filter((key) => {
      if (key === 'items') {
        return JSON.stringify(original.items) !== JSON.stringify(req.body.items);
      }
      return original[key] !== req.body[key];
    });

    const updateHistory = original.updateHistory || [];
    if (changedFields.length > 0) {
      const fieldDetails = changedFields.map((key) => {
        if (key === 'items') {
          return {
            key,
            before: original.items,
            after: req.body.items
          };
        }
        return {
          key,
          before: original[key],
          after: req.body[key]
        };
      });

      updateHistory.push({ updatedAt, fields: fieldDetails });
    }

    const updated = {
      ...original,
      ...req.body,
      id: req.params.id,
      updatedAt,
      updateHistory
    };
    entries[index] = updated;
    await writeEntries(entries);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update entry' });
  }
});

app.listen(3001, () => {
  console.log('Server listening on http://localhost:3001');
});

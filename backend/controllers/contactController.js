import Contact from '../models/contactModel.js';

export const submitContact = (req, res) => {
  Contact.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error aa gaya' });
    res.status(201).json({ success: true, id: result.insertId, message: 'Contact form submit ho gaya' });
  });
};

export const getContacts = (req, res) => {
  Contact.getAll((err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error' });
    res.json(result);
  });
};

// UPDATE - Admin edit karega
export const updateContact = (req, res) => {
  Contact.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Update nahi hua' });
    res.json({ success: true, message: 'Update ho gaya' });
  });
};

// DELETE - Admin delete karega
export const deleteContact = (req, res) => {
  Contact.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Delete nahi hua' });
    res.json({ success: true, message: 'Delete ho gaya' });
  });
};



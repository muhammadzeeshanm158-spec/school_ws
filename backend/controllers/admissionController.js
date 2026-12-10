import Admission from '../models/admissionModel.js';

export const submitAdmission = (req, res) => {
  Admission.create(req.body, (err, result) => {
    if (err) {
      console.log('Submit Error:', err);
      return res.status(500).json({ success: false, message: 'Error aa gaya' });
    }
    res.status(201).json({ success: true, id: result.insertId, message: 'Admission form submit ho gaya' });
  });
};

export const getAdmissions = (req, res) => {
  Admission.getAll((err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error' });
    res.json(result);
  });
};

// ===== YE NAYA HAI - GR Number se student nikalo, Fees Card ke liye =====
export const getByGrNumber = (req, res) => {
  const { grNumber } = req.params;
  Admission.getByGrNumber(grNumber, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Error' });
    if (!results || results.length === 0) {
      return res.status(404).json({ success: false, message: 'Is GR Number ka student nahi mila' });
    }
    res.json(results[0]);
  });
};

export const updateAdmission = (req, res) => {
  // ===== FIX - dob ko saaf karo =====
  const data = { ...req.body };

  // Agar dob me Time bhi aaya hai to sirf Date wala hissa lo
  // 2025-11-27T00:00:00.000Z -> 2025-11-27
  if (data.dob) {
    data.dob = String(data.dob).split('T')[0];
  }

  console.log('Update Data:', data);

  Admission.update(req.params.id, data, (err) => {
    if (err) {
      console.log('Update Error:', err); // Ab asli error Backend me dikhega
      return res.status(500).json({ success: false, message: 'Update nahi hua', error: err.message });
    }
    res.json({ success: true, message: 'Update ho gaya' });
  });
};

export const deleteAdmission = (req, res) => {
  Admission.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Delete nahi hua' });
    res.json({ success: true, message: 'Delete ho gaya' });
  });
};
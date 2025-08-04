import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    projectType: '',
    description: ''
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileSelect = (files) => {
    const newFiles = Array.from(files).filter(file => {
      // Vérifier si c'est une image
      if (!file.type.startsWith('image/')) return false;
      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) return false;
      // Éviter les doublons
      return !uploadedFiles.some(existing => existing.name === file.name);
    });

    newFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedFiles(prev => [...prev, {
          file,
          name: file.name,
          size: file.size,
          preview: e.target.result,
          id: Date.now() + Math.random()
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileInput = (e) => {
    handleFileSelect(e.target.files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const subject = `Nouvelle demande de projet - ${formData.projectType}`;
    let body = `
Nouveau projet reçu !

Nom: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Type de projet: ${formData.projectType}

Description:
${formData.description}
    `;

    if (uploadedFiles.length > 0) {
      body += `\n\nFichiers joints: ${uploadedFiles.length} image(s)`;
      uploadedFiles.forEach((file, index) => {
        body += `\n- ${file.name} (${formatFileSize(file.size)})`;
      });
      body += `\n\nNote: Les images sont disponibles dans le formulaire web.`;
    }
    
    window.location.href = `mailto:contact@ithar.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const projectTypes = [
    'CV / Portfolio',
    'Réseaux Sociaux', 
    'Posters / Affiches',
    'Présentations',
    'Logo / Identité visuelle',
    'Site web',
    'Autre'
  ];

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="contact-title">Contactez-nous</h1>
        <p className="contact-subtitle">Démarrons votre projet ensemble</p>
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Prénom *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="Votre prénom"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Nom *</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
              className="form-input"
              placeholder="Votre nom"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="form-input"
            placeholder="votre.email@exemple.com"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Type de projet *</label>
          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleInputChange}
            required
            className="form-select"
          >
            <option value="">Sélectionnez le type de projet</option>
            {projectTypes.map((type, index) => (
              <option key={index} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Description du projet *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            className="form-textarea"
            placeholder="Décrivez votre projet en détail : objectifs, style souhaité, couleurs, inspirations, délais..."
          />
        </div>

        {/* Nouvelle section d'upload d'images */}
        <div className="form-group">
          <label className="form-label">Images de référence (optionnel)</label>
          <p style={{ fontSize: '14px', color: '#8B7355', marginBottom: '15px', fontWeight: '500' }}>
            Ajoutez des images pour illustrer vos idées, inspirations ou références (JPG, PNG, max 5MB par image)
          </p>
          
          <div
            className={`upload-area ${isDragging ? 'dragging' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => document.getElementById('file-input').click()}
            style={{
              border: isDragging ? '3px dashed #B19CD9' : '3px dashed rgba(177, 156, 217, 0.4)',
              borderRadius: '12px',
              padding: '40px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              background: isDragging 
                ? 'linear-gradient(135deg, rgba(177, 156, 217, 0.1) 0%, rgba(232, 180, 203, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(240, 237, 232, 0.7) 0%, rgba(248, 244, 240, 0.9) 100%)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease',
              marginBottom: '20px',
              boxShadow: isDragging 
                ? '0 8px 24px rgba(177, 156, 217, 0.3)' 
                : '0 4px 16px rgba(177, 156, 217, 0.15)'
            }}
          >
            <div style={{ 
              fontSize: '48px', 
              marginBottom: '15px',
              background: 'linear-gradient(135deg, #B19CD9 0%, #E8B4CB 50%, #8BB5E8 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(2px 2px 4px rgba(177, 156, 217, 0.3))'
            }}>
              📁
            </div>
            <p style={{ 
              fontSize: '18px', 
              fontWeight: '600', 
              color: '#2A1A2E', 
              marginBottom: '8px',
              textShadow: '0 1px 2px rgba(177, 156, 217, 0.2)'
            }}>
              Glissez vos images ici ou cliquez pour sélectionner
            </p>
            <p style={{ 
              fontSize: '14px', 
              color: '#8B7355',
              fontWeight: '500'
            }}>
              Formats acceptés: JPG, PNG • Taille max: 5MB par image
            </p>
            <input
              id="file-input"
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
          </div>

          {/* Aperçu des fichiers uploadés */}
          {uploadedFiles.length > 0 && (
            <div>
              <h4 style={{ 
                marginBottom: '20px', 
                color: '#2A1A2E',
                fontSize: '16px',
                fontWeight: '600',
                textShadow: '0 1px 2px rgba(177, 156, 217, 0.2)'
              }}>
                Images sélectionnées ({uploadedFiles.length})
              </h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
                gap: '15px' 
              }}>
                {uploadedFiles.map((file) => (
                  <div key={file.id} style={{ position: 'relative' }}>
                    <div style={{
                      aspectRatio: '1',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid rgba(177, 156, 217, 0.3)',
                      background: 'linear-gradient(135deg, rgba(240, 237, 232, 0.5) 0%, rgba(248, 244, 240, 0.8) 100%)',
                      boxShadow: '0 4px 16px rgba(177, 156, 217, 0.2)',
                      transition: 'all 0.3s ease'
                    }}>
                      <img
                        src={file.preview}
                        alt={file.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(file.id)}
                      style={{
                        position: 'absolute',
                        top: '-10px',
                        right: '-10px',
                        background: 'linear-gradient(135deg, #E8B4CB 0%, #B19CD9 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '28px',
                        height: '28px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(177, 156, 217, 0.4)',
                        transition: 'all 0.3s ease',
                        transform: 'scale(1)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.1)';
                        e.target.style.boxShadow = '0 6px 16px rgba(177, 156, 217, 0.5)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = '0 4px 12px rgba(177, 156, 217, 0.4)';
                      }}
                    >
                      ×
                    </button>
                    <div style={{ marginTop: '12px' }}>
                      <p style={{ 
                        fontSize: '13px', 
                        color: '#2A1A2E', 
                        fontWeight: '500',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        marginBottom: '4px'
                      }}>
                        {file.name}
                      </p>
                      <p style={{ 
                        fontSize: '12px', 
                        color: '#8B7355',
                        fontWeight: '400'
                      }}>
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="submit-button">
          Envoyer ma demande
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
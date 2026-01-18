// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-button');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Add fade-in animation for content
    const logoContainer = document.querySelector('.logo-container');
    const contactButtons = document.querySelector('.contact-buttons');
    
    if (logoContainer) {
        logoContainer.style.opacity = '0';
        logoContainer.style.transform = 'translateX(-30px)';
        logoContainer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            logoContainer.style.opacity = '1';
            logoContainer.style.transform = 'translateX(0)';
        }, 200);
    }

    if (contactButtons) {
        contactButtons.style.opacity = '0';
        contactButtons.style.transform = 'translateX(30px)';
        contactButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            contactButtons.style.opacity = '1';
            contactButtons.style.transform = 'translateX(0)';
        }, 400);
    }
});

// Function to confirm and send email
function confirmEmail() {
    const userConfirmed = confirm("Would you like to send us an email? This will open your default email app.");
    
    if (userConfirmed) {
        window.location.href = 'mailto:STEMPATH@gmail.com';
    }
}

// Function to confirm and add phone number to contacts
function confirmAddContact() {
    const userConfirmed = confirm("Would you like to add our contact information to your phone? A contact card will be downloaded.");
    
    if (userConfirmed) {
        addToContacts();
    }
}

// Function to add phone number to contacts
function addToContacts() {
    const phoneNumber = '955-4034';
    const contactName = 'STEMPath';
    
    // Create vCard format
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${contactName}
TEL;TYPE=VOICE:${phoneNumber}
END:VCARD`;
    
    // Create a blob with the vCard data
    const blob = new Blob([vCard], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = 'STEMPath_Contact.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Show confirmation message
    alert('Contact card downloaded successfully! You can now add it to your contacts.');
}

// Function to confirm and visit Facebook
function confirmFacebook() {
    const userConfirmed = confirm("Would you like to visit our Facebook page? This will open in a new tab.");
    
    if (userConfirmed) {
        window.open('https://www.facebook.com/fletcharcher.arado', '_blank');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    fetch('https://intern-portal-backend-ebn9.onrender.com/api/data/')
        .then(response => response.json()) 
        .then(data => {
            
            document.getElementById('intern-name').textContent = data.internName;
            document.getElementById('referral-code').textContent = data.referralCode;
            document.getElementById('total-donations').textContent = data.totalDonations;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            document.getElementById('intern-name').textContent = 'Error';
        });
});
document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('contact-form');
    var msg = document.getElementById('form-message');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            msg.style.display = 'block';
            form.reset();
            setTimeout(function() {
                msg.style.display = 'none';
            }, 2500);
        });
    }
});
let form = document.querySelector(window.FORM_SELECTOR);
let status = false;

form.onsubmit = async (e) => {
	if(!status) {
		e.preventDefault();
		let formData = new FormData(form);
		let data = JSON.stringify(Object.fromEntries(formData));
		let response = await fetch(window.API_URL + '/api/leads', {
	      method: 'POST',
	      body: data,
	      headers: {
		      'Content-Type': 'application/json',
		      'X-API-Key': window.API_KEY
		      // 'Content-Type': 'application/x-www-form-urlencoded',
		  },
	    });

	    if(response.ok) {
	    	status = true;
	    	form.submit();
	    }
	}
}
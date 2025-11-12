<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <link rel="icon" href="/favicon.ico" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-1BmE4kWBq78iYhFldvKuhfTAU6auU8tT94WrHftjDbrCEXSU1oBoqyl2QvZ6jIW3" crossorigin="anonymous">
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta
      name="description"
      content="Form example"
    />
    <link rel="apple-touch-icon" href="logo192.png" />
    <!--
      manifest.json provides metadata used when your web app is installed on a
      user's mobile device or desktop. See https://developers.google.com/web/fundamentals/web-app-manifest/
    -->
    <link rel="manifest" href="/manifest.json" />
    <!--
      Notice the use of  in the tags above.
      It will be replaced with the URL of the `public` folder during the build.
      Only files inside the `public` folder can be referenced from the HTML.

      Unlike "/favicon.ico" or "favicon.ico", "/favicon.ico" will
      work correctly both with client-side routing and a non-root public URL.
      Learn how to configure a non-root public URL by running `npm run build`.
    -->
    <title>Form integration example</title>
    <style>
      html, body {
        margin: 0;
        padding: 0;
      }
    </style>
  </head>
  <body>
    <div class="container mt-4">
      <div class="row">
        <div class="col">
          <h3>⚙️ Integration</h3>
          <p>This integration pulls data from your form, submits it to the portal, and then performs the default form action.</p>
          <h5>Form requirements</h5>
          <h6>Possible name attribute of an &lt;input&gt; elements:</h6>
          <ul>
            <li>firstname</li>
            <li>lastname</li>
            <li>email</li>
            <li>phone</li>
            <li>country</li>
            <li>password</li>
          </ul>
        <h6>How to add new landing page / form?</h6>
        <p>Add new lead source in portal settings to get <b>API_KEY</b></p>
        <h6>What is <b>FORM_SELECTOR</b>?</h6>
        <p>It's a selector to find your form on a page. Uses document.querySelector().</p>
        <p>Possible values: <i>tag 'form', id '#form', etc...</i></p>
        <br />
        <h6>Paste this snippet before &lt;/body&gt; tag</h6>
         <code style="color: #000;">
            <div class="px-3 py-2 shadow rounded">
            &lt;script type="text/javascript"&gt;<br />
              &nbsp;&nbsp;&nbsp;var API_KEY = '<span style="color: #f00">YOUR_API_KEY</span>';<br />
              &nbsp;&nbsp;&nbsp;var API_URL = '<span style="color: #f00">YOUR_PORTAL_URL</span>'; <br />
              &nbsp;&nbsp;&nbsp;var FORM_SELECTOR = '<span style="color: #f00">form</span>'; <br /><br />
              &nbsp;&nbsp;&nbsp;document.write("&lt;script type='text/javascript' src='" + API_URL + "/form/portal.js'><\/script>"); <br />
            &lt;/script&gt;<br />
          </div>
            &lt;/body&gt;
          </code>
        </div>
        <div class="col">
          <h3 class="mb-3">🔥 Lead form example</h3>
          <div class="shadow px-5 py-4 mb-5 bg-body rounded">
            <form method="POST">
              <div class="row">   
                <div class="col mb-3">
                  <label for="firstname" class="form-label">Firstname</label>
                  <input name="firstname" type="text" class="form-control" id="firstname">
                </div>
                <div class="col mb-3">
                  <label for="lastname" class="form-label">Lastname</label>
                  <input name="lastname" type="text" class="form-control" id="lastname">
                </div>
              </div>
              <div class="row">   
                <div class="col mb-3">
                  <label for="email" class="form-label">Email address</label>
                  <input name="email" type="email" class="form-control" id="email">
                </div>
                <div class="col mb-3">
                  <label for="phone" class="form-label">Phone</label>
                  <input name="phone" type="text" class="form-control" id="phone">
                </div>
              </div>
              <div class="row">
                <div class="col mb-3">
                  <label for="country" class="form-label">Country</label>
                  <select name="country" class="form-select">
                    <?php
                      // Code block for fetching countries
                      $countries = json_decode(file_get_contents('https://portal.zelcode.ru/api/countries'));
                      foreach ($countries as $country) {
                        echo '<option value=' . $country->id . '>' . $country->name . '</option>';
                      }
                    ?>
                  </select>
                </div>
                <div class="col mb-3">
                  <label for="password" class="form-label">Password</label>
                  <input name="password" type="password" class="form-control" id="password">
                </div>
              </div>
              <div class="d-flex justify-content-end">
                <button type="submit" class="btn btn-primary">✨ Submit</button>
              </div>
            </form>
          </div>
          <div class="row d-flex">
            <div class="col-4">
              <h3>🚀 Result</h3>
            </div>
            <div class="col-8 align-self-end <?php if(!$_POST) echo 'text-end'; ?>">
              <?php if($_POST) {
                echo  '<pre>';
                print_r($_POST);
                echo '</pre>';
              } else {
                echo '<h5>Will be available after form submission</h5>';
              }?>
            </div>
          </div>
        </div>
      </div>
    </div>
    <script type="text/javascript">
      var API_KEY = 'X8urjXYGPUxkwPqy';
      var API_URL = 'https://crm.tradetoolsfx.com';
      var FORM_SELECTOR = 'form';
      document.write("<script type='text/javascript' src='"+ API_URL + "/form/portal.js'><\/script>");
    </script>
  </body>
</html>
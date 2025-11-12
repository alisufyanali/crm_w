@extends('layouts.app')

@section('content')
<div class="container-fluid">
	<div class="row justify-content-center">
		<div class="col-md-4 my-3 mb-lg-5">
			<h2 class="text-white  text-center my-3">{{ __('Sign in to client portal') }}</h2>
			<div class="card mx-5">
				<div class="card-body mt-3">
					<form method="POST" action="{{ route('login') }}">
						@csrf

						<div class="form-group row">
							<div class="col-md-12">
								<input id="email" placeholder="{{ __('Email') }}" type="email" class="form-control @error('email') is-invalid @enderror" name="email" value="{{ old('email') }}" required autocomplete="email" autofocus>

								@error('email')
									<span class="invalid-feedback" role="alert">
										<strong>{{ $message }}</strong>
									</span>
								@enderror
							</div>
						</div>

						<div class="form-group row">
							<div class="col-md-12">
								<input id="password" placeholder="{{ __('Password') }}" type="password" class="form-control @error('password') is-invalid @enderror" name="password" required autocomplete="current-password">

								@error('password')
									<span class="invalid-feedback" role="alert">
										<strong>{{ $message }}</strong>
									</span>
								@enderror
							</div>
						</div>

						<div class="form-group row">
							<div class="col-md-6">
								<div class="form-check">
									<input class="form-check-input" type="checkbox" name="remember" id="remember" {{ old('remember') ? 'checked' : '' }}>

									<label class="form-check-label" for="remember">
										{{ __('Remember Me') }}
									</label>
								</div>
							</div>
							<div class="col-md-6 text-right">
								<button type="submit" class="btn btn-success text-uppercase">
									{{ __('Sign In') }}
								</button>
							</div>
						</div>
					</form>
				</div>
			</div>
			<div class="row justify-content-center text-white my-3">
				@if (Route::has('password.request'))
				<a class="text-white px-2" href="{{ route('password.request') }}">
					<h5 class="mb-0">{{ __('Forgot password?') }}</h5>
				</a>
				@endif
				 <h5 class="mb-0">{{ __('Don’t have an account?') }}</h5>
				  <a class="text-white px-2" href="{{ route('register') }}">
				 	<h5 class="mb-0">{{ __('Sign Up') }}</h5>
				  </a>
				 </button>
			</div>
		</div>
	</div>
	@include('layouts/disclaimer')
</div>

@endsection
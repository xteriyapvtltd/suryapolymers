<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\User\ContactController;


Route::post('/contact', [ContactController::class, 'sendEnquiry']); 
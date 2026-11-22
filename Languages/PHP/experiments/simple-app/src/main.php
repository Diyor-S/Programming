<?php
declare(strict_types=1);

require_once __DIR__ . "/Models/User.php";
require_once __DIR__ . "/Models/Passport.php";


use Models\User as MainUser;
use Models\Passport;

function app(): void
{
    $newUser = new MainUser("L", 10);
    $newPassport = new Passport(
        "S",
        "H",
        new DateTimeImmutable("1-1-2000"),
        new DateTimeImmutable("1-1-2025"),
        new DateTimeImmutable("1-1-2030")
    );

    $newUser->getDetails();

    echo "This is the User: {$newPassport->fullName()} \n";
    echo "This is the age: {$newPassport->calculateAge()}";
    echo "This is the birthdate of the user: {$newPassport->birthDate->format("d.m.Y")}";
}

app();

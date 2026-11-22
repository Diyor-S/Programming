<?php

/*

What about the Passport implementation?
What attributes does the passport have?

*/

namespace Models;

use DateTimeImmutable;

class Passport
{
    public $firstName;
    public $lastName;
    public $birthDate;
    public $createdAt;
    public $expiresAt;

    function __construct(
        string $firstName,
        string $lastName,
        DateTimeImmutable $birthDate,
        DateTimeImmutable $takenAt,
        DateTimeImmutable $expiresAt,
    ) {
        $this->firstName = $firstName;
        $this->lastName = $lastName;
        $this->birthDate = $birthDate;
        $this->createdAt = $takenAt;
        $this->expiresAt = $expiresAt;
    }

    function calculateAge(): int
    {
        $now = new DateTimeImmutable();
        $age = $now->diff($this->birthDate);

        return $age->y;
    }

    function fullName(): string {
        return "$this->firstName $this->lastName";
    }
}

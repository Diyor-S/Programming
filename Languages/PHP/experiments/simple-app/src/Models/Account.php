<?php

//use Ramsey\Uuid\Uuid;
use Models\User;

class Card {
//    protected $id;
    protected $type;

    public $number;
    public $expiresAt;

    private function __construct(string $raw)  {
        $this->raw = $raw;

//        $this->id = Uuid::uuid4();

    }
}

class UzbekCard extends Card {
    ...
}


class GlobalCard extends Card {

}

class Account {
    private $id;

    function __construct(User user) {
        $this->id = Uuid::uuid4();

        $this->user = user;
        $this->card = DefaultCard();

    }
}
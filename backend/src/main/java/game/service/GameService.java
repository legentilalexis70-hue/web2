package game.service;


import game.GameDTO;
import game.repository.GameCrudRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class GameService {
    //private Map<Long, Todo> todos;
    //private static long cpt=1;
    @Autowired
    private GameCrudRepository repository;

    public void createGame(GameDTO intial_instance) {
        repository.save(intial_instance);
    }

    public Optional<GameDTO> getGame(String name){
        return repository.findById(name);
    }

    public boolean saveGame(GameDTO instance){
        Optional<GameDTO> game=repository.findById(instance.getName());
        if (game.isPresent()){
            repository.save(instance);
            return true;
        }
        else{
            return false;
        }
    }

    public Iterator<GameDTO> getGamelist(){
        return repository.findAll().iterator();
    }
}

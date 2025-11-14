package game.restservice;
import game.restservice.GameCrudRepository;


import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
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
        Optional<GameDTO> game=repository.findById(instance.getname());
        if (game.isPresent()){
            repository.save(instance);
            return true;
        }
        else{
            return false;
        }
    }

    public Iterable<GameDTO> getGamelist(){
        return repository.findAll();
    }
}

package game.restservice;
import game.restservice.GameService;
import org.apache.catalina.startup.ClassLoaderFactory.Repository;
import org.apache.logging.log4j.message.Message;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.*;

import com.fasterxml.jackson.annotation.JacksonInject;

@RestController
@RequestMapping("/map")
public class GameController {
    @Autowired
    private final GameService service;

    public GameController(GameService service) {
        this.service = service;
    }

    @PostMapping(path = "save", consumes = MediaType.APPLICATION_JSON_VALUE)
    public void create(@RequestBody GameDTO map) {
        this.service.createGame(map);
    }

    @GetMapping(path="{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public GameDTO get(@PathVariable("id") String name) throws ResponseStatusException{
        Optional<GameDTO> res=this.service.getGame(name);
        if (res.isPresent()){
            return res.get();
        }
        else{
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping(path="listMap", produces = MediaType.APPLICATION_JSON_VALUE)
    public Iterable<GameDTO> getlist(){
        return this.service.getGamelist();
    }

    @PutMapping(path = "save", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Message> save(@RequestBody GameDTO map) {
        boolean finded= this.service.saveGame(map);
        if (finded){
            return ResponseEntity.ok().build();
        }
        else{
            return ResponseEntity.notFound().build();
        }
    }
}


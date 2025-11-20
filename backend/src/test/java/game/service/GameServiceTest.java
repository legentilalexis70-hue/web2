package game.service;

import java.util.*;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import game.GameDTO;
import game.TileDTO;
import game.TestUtils;
import game.repository.GameCrudRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
//import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(SpringExtension.class)
@SpringBootTest
public class GameServiceTest {
    // Mocking the repository
    @MockBean
    private GameCrudRepository repository;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private GameService service;

    GameDTO g1;
    GameDTO g2;
    GameDTO g3;
    List<List<TileDTO>> tempMap;

    @BeforeEach
    void setUp() {
        tempMap = TestUtils.createTestMap(objectMapper);
        g1 = new GameDTO("Map1",tempMap,10,10);
        g2 = new GameDTO("Map2",tempMap,15,10);
        g3 = new GameDTO("Map3",tempMap,10,15);
    }

   
    @Test()
    public void getGameTest() {
        // Configuring the mock so that a call to 'save' with 'todo' will return the same todo
        Mockito.when(repository.findById("Map1")).thenReturn(Optional.of(g1));

        Optional<GameDTO> res = service.getGame("Map1");

        // Checking that the method returns the result of 'save'.
        // To adapt since not same:
        assertSame(g1, res.get());
    }
    @Test()
    public void getNull() {
        Mockito.when(repository.findById("Map5")).thenReturn(Optional.empty());

        Optional<GameDTO> res = service.getGame("Map5");

        assertSame(res,Optional.empty());
    }

    public static <T> boolean iteratorsEqual(Iterator<T> it1, Iterator<T> it2) {
        while (it1.hasNext() && it2.hasNext()) {
            T e1 = it1.next();
            T e2 = it2.next();
            if (!Objects.equals(e1, e2)) {
                return false;
            }
        }
        // ils doivent se terminer en même temps
        return !it1.hasNext() && !it2.hasNext();
    }

    @Test()
    public void getListTest() {
        GameDTO gtest_1 = new GameDTO("Map1",tempMap,10,10);
        GameDTO gtest_2 = new GameDTO("Map2",tempMap,15,10);
        GameDTO gtest_3 = new GameDTO("Map3",tempMap,10,15);
        List<GameDTO> glist = new ArrayList<>();
        glist.add(g1);
        glist.add(g2);
        glist.add(g3);
        Mockito.when(repository.findAll()).thenReturn(glist);
        Iterator<GameDTO> res= service.getGamelist();
        assertTrue(iteratorsEqual(res,glist.iterator()));
    }
    @Test()
    public void saveFoundtest() {
        GameDTO gtest_1 = new GameDTO("Map1",tempMap,10,10);
        Mockito.when(repository.findById("Map1")).thenReturn(Optional.of(gtest_1));
        assertTrue(service.saveGame(gtest_1));
    }
    @Test()
    public void saveNotFoundtest() {
        GameDTO gtest_2 = new GameDTO("Map5",tempMap,10,10);
        Mockito.when(repository.findById("Map5")).thenReturn(Optional.empty());
        assertFalse(service.saveGame(gtest_2));
    }
}

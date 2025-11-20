package game.controller;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import static net.bytebuddy.matcher.ElementMatchers.is;
import static org.hamcrest.collection.IsCollectionWithSize.hasSize;
import static org.hamcrest.core.IsEqual.equalTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.*;

import game.GameDTO;
import game.TestUtils;
import game.TileDTO;
import game.service.GameService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
//import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.boot.test.mock.mockito.MockBean;

import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

import javax.persistence.Transient;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
public class GameControllerTest {
    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private GameService service;
    String baseUrl="/api/v1/public";
    @Transient
    List<List<TileDTO>> tempMap;

    @BeforeEach
    void setUp() {
        tempMap = TestUtils.createTestMap(objectMapper);
    }

    @Test
    void createTest() throws Exception {
        mvc.perform(post(baseUrl+"/map/save")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                          "name": "testMap",
                          "MapGrid": [
                            [
                              {
                                "i": 0,
                                "j": 0,
                                "type": "PLAIN",
                                "animal": "EMPTY"
                              }
                            ]
                          ],
                          "score": 0,
                          "turn": 0
                        }"""))
                .andExpect(status().isOk());
    }

    @Test
    void get() throws Exception {
        Mockito.when(service.getGame("Map"))
                .thenReturn(Optional.of(new GameDTO("Map",tempMap,10,10)));

        mvc.perform(MockMvcRequestBuilders.get(baseUrl+"/map/Map"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.name", equalTo("Map")))
                .andExpect(jsonPath("$.score", equalTo(10)));
    }

    @Test
    void getNone() throws Exception {
        Mockito.when(service.getGame("Map"))
                .thenReturn(Optional.empty());

        mvc.perform(MockMvcRequestBuilders.get(baseUrl+"/map/Map"))
                .andExpect(status().isNotFound());
    }

    @Test
    void getList() throws Exception {
        List<GameDTO> g = new  ArrayList<>();
        g.add(new GameDTO("Map",tempMap,10,10));
        g.add(new GameDTO("lol",tempMap,15,10));
        Iterator<GameDTO> yo = g.iterator();
        Mockito.when(service.getGamelist()).thenReturn(yo);

        mvc.perform(MockMvcRequestBuilders.get(baseUrl+"/map/listMap"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$[0].name", equalTo("Map")))
                .andExpect(jsonPath("$[1].name", equalTo("lol")))
                .andExpect(jsonPath("$[0].score", equalTo(10)))
                .andExpect(jsonPath("$[1].score", equalTo(15)));
    }

    @Test
    void put_successfully() throws Exception {
        Mockito.when(service.saveGame(Mockito.any())).thenReturn(true);

        mvc.perform(put(baseUrl+"/map/save")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                          "name": "testMap",
                          "map": [
                            [
                              {
                                "i": 0,
                                "j": 0,
                                "type": "PLAIN",
                                "animal": "EMPTY"
                              }
                            ]
                          ],
                          "score": 0,
                          "turn": 0
                        }"""))
                .andExpect(status().isOk());
    }

    @Test
    void put_unsuccessfully() throws Exception {
        Mockito.when(service.saveGame(Mockito.any())).thenReturn(false);

        mvc.perform(put(baseUrl+"/map/save")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "name": "testMap",
                          "map": [
                            [
                              {
                                "i": 0,
                                "j": 0,
                                "type": "PLAIN",
                                "animal": "EMPTY"
                              }
                            ]
                          ],
                          "score": 0,
                          "turn": 0
                        }"""))
                .andExpect(status().isNotFound());
    }
}

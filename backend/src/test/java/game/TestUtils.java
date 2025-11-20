package game;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.List;

public class TestUtils {
    public static List<List<TileDTO>> createTestMap(ObjectMapper objectMapper){
        TileDTO tile1 = new TileDTO();
        tile1.setI(0);
        tile1.setJ(0);
        tile1.setTileScore(0);
        tile1.setType("PLAIN");
        tile1.setAnimal("EMPTY");

        List<TileDTO> row1 = List.of(tile1);
        List<List<TileDTO>> testMap = List.of(row1);
        return testMap;
        //return objectMapper.writeValueAsString(testMap);//the GameDTO receives a JSON String before converting it to the desired type
    }
}

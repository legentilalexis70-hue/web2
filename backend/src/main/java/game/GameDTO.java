package game;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.*;
import java.util.List;


@Entity
public class GameDTO {
    @Id
    private String name;

    @Convert(converter = MapGridToStringConverter.class)
    @Column(name = "map_grid", columnDefinition = "CLOB")//CLOB=character large object //"map_grid" because JPA uses snake case
    private List<List<TileDTO>> mapGrid;
    private int score;
    private int turn;

    public GameDTO(String n, List<List<TileDTO>> m, int s, int t) {
        this.mapGrid = m;
        this.name = n;
        this.score = s;
        this.turn = t;
    }

    public GameDTO() {}


    public String getName(){
        return this.name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public List<List<TileDTO>> getMapgrid(){
        return this.mapGrid;
    }
    public void setMapgrid(List<List<TileDTO>> mapGrid) {
        this.mapGrid = mapGrid;
    }
    public int getScore(){
        return this.score;
    }
    public void setScore(int score) {
        this.score = score;
    }
    public int getTurn(){
        return this.turn;
    }
    public void setTurn(int turn) {
        this.turn = turn;
    }
}

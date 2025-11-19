package game;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.*;




@Entity
public class GameDTO {
    @Id
    private String name;
    @Column(columnDefinition = "TEXT")
    private String MapGrid;
    private int score;
    private int turn;

    public GameDTO(String n, String map, int s, int t) {
        this.MapGrid = map;
        this.name = n;
        this.score = s;
        this.turn = t;
    }

    public GameDTO() {
        this.MapGrid = "";
        this.name = "";
        this.score = 0;
        this.turn = 0;
    }


    public String getName(){
        return this.name;
    }
    public String getMapgrid(){
        return this.MapGrid;
    }
    public int getScore(){
        return this.score;
    }
    public int getTurn(){
        return this.turn;
    }
}

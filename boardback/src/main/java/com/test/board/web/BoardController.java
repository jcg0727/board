package com.test.board.web;

import com.test.board.entity.Board;
import com.test.board.service.BoardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Objects;

@RestController
public class BoardController {

    @Autowired
    BoardService boardService;

    @RequestMapping(value = "/boardList", method = RequestMethod.GET, produces = "application/json")
    @ResponseBody
    public List<Board> getBoardList() {
         return boardService.getBoardList();
    }

    @RequestMapping(value = "/boardInsert", method = RequestMethod.POST, produces = "application/json")
    @ResponseBody
    public void insertBoard(@RequestBody Board board) {
        boardService.insertBoard(board);
    }

    @RequestMapping(value = "/boardDelete", method = RequestMethod.POST, produces = "application/json")
    @ResponseBody
    public void deleteBoard(@RequestBody List<String> idList) {
        boardService.deleteBoard(idList);
    }

    @RequestMapping(value = "/boardInfo", method = RequestMethod.POST, produces = "application/json")
    @ResponseBody
    public HashMap<String, Object> getBoardInfo(@RequestBody Integer id) {
        return boardService.getBoardInfo(id);
    }

    @RequestMapping(value = "/boardUpdate", method = RequestMethod.POST, produces = "application/json")
    @ResponseBody
    public void boardUpdate(@RequestBody Board board) {
        boardService.updateBoard(board);
    }

}

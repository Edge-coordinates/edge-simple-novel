import { Card, CardActionArea, CardContent, CardMedia } from "@mui/material";

import FontSizeController from "@/component/Reader/FontSizeController.tsx";
import { Link } from "wouter";
export namespace Home {
    export type Show = {};

    const src = encodeURI("/舍得门 版权 @边缘坐标、轮回红尘殇.jpg");
    export const Show: React.FC<Show> = () => {
        return (
            <div className="w-10/12 mx-auto mt-10">
                <FontSizeController selector=".markdown-body" />
                <div className="mt-5" />
                <Card
                    sx={{
                        width: 360,
                        borderRadius: 3,
                        boxShadow: 3,
                        overflow: "hidden",
                        bgcolor: "background.paper",
                    }}
                >
                    <CardActionArea component={Link} to="/book/舍得门/read/0">
                        <CardMedia
                            component="img"
                            image={src}
                            alt="舍得门"
                            loading="lazy"
                            sx={{
                                display: "block",
                                width: "100%",
                                // 竖向卡片常见比例；需要更高更窄可改成 2/3 或 9/16
                                // aspectRatio: "3 / 4",
                                objectFit: "cover",
                            }}
                        />
                        <CardContent sx={{ py: 2.5 }}>
                            {
                                /* <Typography component="h1" variant="h5" fontWeight={700}>
                                舍得门
                            </Typography> */
                            }
                            <div>
                                最新章节：
                            </div>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </div>
        );
    };

    export type Container = {};

    export const Container: React.FC<Container> = () => {
        return <Show />;
    };
}

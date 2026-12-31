// 使用公开接口，不在仓库中保存账号或 Cookie。
var rule = {
    title: '哔哩直播',
    host: 'https://api.live.bilibili.com',
    headers: {'User-Agent':'PC_UA', Referer:'https://live.bilibili.com/'},
    class_name: '推荐直播',
    class_url: '1',
    homeUrl: 'https://api.live.bilibili.com/room/v1/room/get_user_recommend?page=1&page_size=20',
    url: 'https://api.live.bilibili.com/room/v1/room/get_user_recommend?page=fypage&page_size=20',
    detailUrl: 'https://api.live.bilibili.com/room/v1/Room/get_info?room_id=fyid',
    searchable: 0,
    quickSearch: 0,
    filterable: 0,
    推荐: '*',
    一级: `js:
        const json = JSON.parse(request(input));
        setResult(json.data.map(v => ({title:v.title, img:v.user_cover || v.system_cover, desc:v.uname, url:String(v.roomid)})));
    `,
    二级: `js:
        const json = JSON.parse(request(input));
        const clean = text => String(text || '播放').replace(/[$#]/g,' ');
        const v = json.data;
        VOD = {vod_name:v.title, vod_pic:v.user_cover || v.keyframe, vod_play_from:'B站直播',
            vod_play_url:'直播$https://api.live.bilibili.com/room/v1/Room/playUrl?cid='+v.room_id+'&quality=4&platform=h5'};
    `,
    play_parse: true,
    lazy: `js:
        const data = JSON.parse(request(input)).data;
        if (!data || !data.durl || !data.durl.length) throw new Error('No public stream available');
        input = {parse:0, jx:0, url:data.durl[0].url, header:{Referer:'https://live.bilibili.com/', 'User-Agent':PC_UA}};
    `
};
